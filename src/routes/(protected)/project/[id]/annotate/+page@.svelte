<script lang="ts">
  import { onMount } from "svelte";
  import TextBox from "./TextBox.svelte";
  import type * as PDFJS from "pdfjs-dist";
  import { saveTextAnnotation } from "./PDFUtils.client.js";
  import Sidebar from "./Sidebar.svelte";
  import {
    type AnnotationBase,
    type TextAnnotation,
    isTextAnnotation,
    AnnotationState,
    ToolType,
    CodeType,
  } from "./types.client.js";

  import ProfileIcon from "$lib/components/profile/profile-icon.svelte";
  import {
    Type,
    Image,
    Save,
    LoaderCircle,
    PanelLeftOpen,
    PanelLeftClose,
  } from "lucide-svelte";
  import type { PDFDocumentProxy } from "pdfjs-dist";
  import { PDFDocument } from "pdf-lib";

  import cheeseAnalysis2 from "./../analysis_2024-10-18_08-26-44_plans_5214DiamnondHts.json";

  export let data;

  let isSaving = false;
  let isSidebarVisible = true;

  // PDF viewer
  let pdfDoc: PDFDocumentProxy | null = null;
  let currentPage = 1;
  // TODO: make this dynamic based on page size
  let scale = 0.45;
  let numPages = 0;
  let pageRefs: HTMLDivElement[] = [];

  // Refs
  let containerElement: HTMLDivElement;

  // Annotations
  let currentTool = ToolType.None;
  let currentCode = CodeType.Other;
  let allAnnotations: AnnotationBase[] = [];
  let checkedCodeTypes: Record<CodeType, boolean> = Object.fromEntries(
    Object.values(CodeType).map((code) => [code, true]),
  ) as Record<CodeType, boolean>;

  // TODO: fix annotations

  // Derived state
  // TODO: smarter way of showing annotations
  $: displayedAnnotations = allAnnotations
    .filter((a) => Math.abs(a.pageNum - currentPage) <= 1)
    .filter(isTextAnnotation)
    .filter((a) => checkedCodeTypes[a.code]);

  // Container for text boxes
  let textBoxContainers: HTMLElement[] = [];

  // Initialize pdf.js
  const initPDFJS = async () => {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
    return pdfjs;
  };

  // Load PDF document
  const loadPDF = async (pdfjs: typeof PDFJS) => {
    try {
      const loadingTask = pdfjs.getDocument(data.pdfURL);
      const pdf = await loadingTask.promise;
      pdfDoc = pdf;
      numPages = pdf.numPages;
      pageRefs = Array(numPages).fill(null);
      textBoxContainers = Array(numPages).fill(null);

      // Render all pages
      for (let i = 1; i <= numPages; i++) {
        await renderPage(i);
      }
    } catch (error) {
      console.error("Error loading PDF:", error);
    }
  };

  const renderPage = async (pageNumber: number) => {
    if (!pdfDoc || !pageRefs[pageNumber - 1]) return;

    try {
      const page = await pdfDoc.getPage(pageNumber);
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) return;

      // TODO: adjust scale for page size

      const viewport = page.getViewport({ scale });
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };

      await page.render(renderContext);

      canvas.addEventListener("mouseup", (event) => {
        handlePageMouseUp(event, pageNumber - 1);
      });

      // Clear existing content and append new canvas
      const pageContainer = pageRefs[pageNumber - 1];
      const existingCanvas = pageContainer.querySelector("canvas");
      if (existingCanvas) {
        pageContainer.removeChild(existingCanvas);
      }
      pageContainer.appendChild(canvas);
    } catch (error) {
      console.error(`Error rendering page ${pageNumber}:`, error);
    }
  };

  const handleScroll = () => {
    if (!containerElement || !pdfDoc) return;

    const scrollPosition = containerElement.scrollTop;
    const pageHeight = containerElement.scrollHeight / numPages;
    const screenCenter = scrollPosition + window.innerHeight / 2;

    // Calculate which page is closest to the middle of the screen
    const newPage = Math.floor(screenCenter / pageHeight) + 1;

    if (newPage !== currentPage) {
      currentPage = newPage;
    }
  };

  function handleToolSelect(tool: ToolType) {
    currentTool = currentTool === tool ? ToolType.None : tool;
  }

  // Replaces onclick (when combined with mouseup) and allows child to stop propagation
  /* function handlePageMouseDown(event: MouseEvent, index: number) {
    document.addEventListener(
      "mouseup",
      handlePageMouseUp.bind(null, event, index),
    );
  } */

  function handlePageMouseUp(event: MouseEvent, index: number) {
    document.removeEventListener(
      "mouseup", handlePageMouseUp.bind(null, event, index));
    // if we have an active annotation, pass this on to canvas
    const wasActive = allAnnotations.some(
      (a) => a.state !== AnnotationState.Passive,
    );
    if (wasActive) return;

    // otherwise, if text tool is active, create textbox
    if (currentTool !== ToolType.Text) return;

    const textBoxContainer = textBoxContainers[index];
    if (!textBoxContainer) return;

    const rect = textBoxContainer.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // TODO: fix position
    createTextBox(x, y);
    event.stopPropagation();
  }

  // Replaces onclick (when combined with mouseup) and allows child to stop propagation
  function handlePDFViewerMouseDown() {
    document.addEventListener("mouseup", handlePDFViewerMouseUp);
  }

  function handlePDFViewerMouseUp() {
    document.removeEventListener("mouseup", handlePDFViewerMouseUp);
    // Set all annotations to passive
    allAnnotations = allAnnotations.map((a) => ({
      ...a,
      state: AnnotationState.Passive,
    }));
  }

  function createTextBox(x: number, y: number) {
    const id = `textbox-${Date.now()}`;
    const newAnnotation: TextAnnotation = {
      author: data.name,
      id,
      type: "text",
      text: "add text",
      state: AnnotationState.Passive,
      code: currentCode,
      x: x - 5,
      y: y - 5,
      width: 100,
      height: 30,
      pageNum: currentPage,
      fontSize: 16,
      fontFamily: "Helvetica",
    };

    allAnnotations = [...allAnnotations, newAnnotation];
    return newAnnotation;
  }

  function deleteTextBox(id: string) {
    allAnnotations = allAnnotations.filter((ann) => ann.id !== id);
  }

  async function handleSave() {
    // TODO: show error if no pdfDoc
    if (!pdfDoc) return;

    try {
      isSaving = true;
      // Refetch pdf. Saving bytes for later causes weird issues, and the file should be browser cached anyway
      const response = await fetch(data.pdfURL);
      const pdfBytes = await response.arrayBuffer();
      const pdfLibDoc = await PDFDocument.load(pdfBytes);

      const pages = pdfLibDoc.getPages();

      const pageAnnotations = allAnnotations.filter(
        (a) => a.pageNum === currentPage,
      );
      for (const annotation of pageAnnotations) {
        if (isTextAnnotation(annotation)) {
          await saveTextAnnotation(
            annotation,
            pdfLibDoc,
            pages[currentPage - 1],
          );
        }
      }

      const modifiedPdfBytes = await pdfLibDoc.save();
      const blob = new Blob([modifiedPdfBytes], { type: "application/pdf" });
      const formData = new FormData();
      formData.append("pdfFile", blob, "annotated-document.pdf");
      await fetch(`?/saveAnnotations`, {
        method: "POST",
        body: formData,
      });
      isSaving = false;
    } catch (error) {
      console.error("Error saving PDF:", error);
    }
  }

  onMount(async () => {
    const pdfjs = await initPDFJS();
    await loadPDF(pdfjs);
  });

  // use cheeseAnalysis2 for sidebar and create map from pagenum to array of recommendations
  let cheeseAnalysis: Record<number, any[]> = {};
  const a = JSON.parse(JSON.stringify(cheeseAnalysis2));
  for (let i = 1; i <= 10; i++) {
    cheeseAnalysis[i] = a.filter((a: any) => parseInt(a.source_page) === i);
  }

  $: if (pageRefs.length === numPages && pageRefs.every((ref) => ref)) {
    // Render all pages when refs are available
    for (let i = 1; i <= numPages; i++) {
      renderPage(i);
    }
  }
</script>

<div class="page-layout">
  <header class="header">
    <div class="toolbar">
      <button
        class="icon-button"
        on:click={() => (isSidebarVisible = !isSidebarVisible)}
        title="Toggle Sidebar"
      >
        {#if isSidebarVisible}
          <PanelLeftClose />
        {/if}
        {#if !isSidebarVisible}
          <PanelLeftOpen />
        {/if}
      </button>

      <div class="tools">
        {#if currentTool === ToolType.Text}
          <select bind:value={currentCode}>
            {#each Object.values(CodeType) as code (code)}
              <option value={code}>{code}</option>
            {/each}
          </select>
        {/if}

        <button
          class="icon-button"
          class:active={currentTool === ToolType.Text}
          on:click={() => handleToolSelect(ToolType.Text)}
          title="Add Text"
        >
          <Type />
        </button>

        <button
          class="icon-button"
          class:active={currentTool === ToolType.Image}
          on:click={() => handleToolSelect(ToolType.Image)}
          title="Add Image"
        >
          <Image />
        </button>

        <button class="icon-button" on:click={handleSave} title="Save PDF">
          {#if isSaving}
            <LoaderCircle class="animate-spin" />
          {:else}
            <Save />
          {/if}
        </button>

        <div class="profile-icon">
          <ProfileIcon name={data.name} />
        </div>
      </div>
    </div>
  </header>

  <main class="main-content">
    {#if isSidebarVisible}
      <Sidebar
        bind:checkedCodeTypes
        annotations={displayedAnnotations}
        cheeseAnalysis2={cheeseAnalysis[currentPage]}
      />
    {/if}

    <div class="pdf-viewer" class:with-sidebar={isSidebarVisible}>
      <div
        class="relative w-full h-full max-h-full mx-auto bg-white rounded-lg shadow-lg"
      >
        <!-- PDF Container -->
        <!-- svelte-ignore a11y-click-events-have-key-events -->
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div
          bind:this={containerElement}
          on:scroll={handleScroll}
          on:mousedown={handlePDFViewerMouseDown}
          class="h-full max-h-full overflow-y-auto relative"
        >
          <!-- Pages -->
          <div class="p-4 flex flex-col items-center gap-8">
            {#each Array(numPages) as _, i}
              <div
                class="relative"
                bind:this={pageRefs[i]}
              >
                <!-- Page number indicator -->
                <div
                  class="absolute top-0 left-0 bg-gray-800 text-white px-2 py-1 text-sm rounded-br"
                >
                  Page {i + 1}
                </div>

                <!-- Annotations for this page -->
                <div
                  class="text-box-container"
                  bind:this={textBoxContainers[i]}
                >
                  {#each displayedAnnotations.filter((a) => a.pageNum === i + 1) as annotation (annotation.id)}
                    <TextBox bind:data={annotation} onDelete={deleteTextBox} />
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </main>
</div>

<style>
  .page-layout {
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: 100vw;
    overflow: hidden;
  }

  .header {
    flex: 0 0 auto;
    border-bottom: 1px solid #ccc;
    background-color: #ffffff;
    z-index: 10;
  }

  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1rem;
    background-color: #dfdfdf;
  }

  .main-content {
    flex: 1;
    display: flex;
    overflow: hidden;
    position: relative;
  }

  .pdf-viewer {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    transition: margin-left 0.3s ease;
  }

  .pdf-viewer.with-sidebar {
    margin-left: 25%;
  }

  .tools {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .icon-button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: 0.25rem;
    transition: background-color 0.2s;
  }

  .icon-button:hover {
    background-color: #e0e0e0;
  }

  .icon-button.active {
    background-color: #d0d0d0;
  }

  .text-box-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
</style>
