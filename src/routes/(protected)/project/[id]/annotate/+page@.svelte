<script lang="ts">
    import { onMount } from 'svelte';
    import { Type, Image, Save, ChevronLeft, ChevronRight, LoaderCircle } from 'lucide-svelte';
    import type { PDFDocumentProxy } from 'pdfjs-dist';
    import { PDFDocument } from 'pdf-lib';
    import { type AnnotationBase, type TextAnnotation, isTextAnnotation, AnnotationState } from './types.client.js';
    import TextBox from './TextBox.svelte';
    import { saveTextAnnotation } from './PDFUtils.client.js';
    import Sidebar from './Sidebar.svelte'; // import sidebar
    import { PanelLeftOpen, PanelLeftClose } from 'lucide-svelte';
    import ProfileIcon from "$lib/components/profile/profile-icon.svelte";
    export let data;
    import { ToolType, CodeType } from './types.client.js';
    let isLoading = false;

    // TODO: fix the cheese analysis
    import cheeseAnalysis2 from "./../analysis_2024-10-18_08-26-44_plans_5214DiamnondHts.json";
    import { int } from 'drizzle-orm/mysql-core';

    // TODO: fix this and get profile from data
    const name = "John Doe";
    let currentCode = CodeType.Other;
    let isSaving = false;
    
    // PDF viewer
    let canvas: HTMLCanvasElement;
    let ctx: CanvasRenderingContext2D | null = null;
    let pdfDoc: PDFDocumentProxy | null = null;
    let pageNum = 1;
    let pageRendering = false;
    let pageNumPending: number | null = null;
    // TODO: make this dynamic based on page size
    let scale = 1;
    let pageCount = 0;

    // Annotations
    let currentTool = ToolType.None;
    let annotations: AnnotationBase[] = [];
    
    // Mouse position tracking
    let canvasRect = { left: 0, top: 0 };
    
    // Container for text boxes
    let textBoxContainer: HTMLElement | null = null;

    // checked comments
    let checkedCodeTypes: Record<CodeType, boolean> = Object.fromEntries(
        Object.values(CodeType).map(code => [code, true])
    ) as Record<CodeType, boolean>;
    
    async function loadPdfJs() {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
      return pdfjs;
    }
  
    async function renderPage(num: number) {
      if (!pdfDoc || !ctx) return;

      pageRendering = true;
      try {
        const page = await pdfDoc.getPage(num);
        const viewport = page.getViewport({ scale });
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        const renderContext = {
          canvasContext: ctx,
          viewport
        };
        
        await page.render(renderContext).promise;
        pageRendering = false;
        
        if (pageNumPending !== null) {
          renderPage(pageNumPending);
          pageNumPending = null;
        }
      } catch (error) {
        console.error('Error rendering page:', error);
        pageRendering = false;
      }
    }
  
    function queueRenderPage(num: number) {
      if (pageRendering) {
        pageNumPending = num;
      } else {
        renderPage(num);
      }
    }
  
    function onPrevPage() {
      if (pageNum <= 1) return;
      pageNum = pageNum - 1;
      queueRenderPage(pageNum);
    }
  
    function onNextPage() {
      if (pageNum >= pageCount) return;
      pageNum = pageNum + 1;
      queueRenderPage(pageNum);
    }
  
    function handleToolSelect(tool: ToolType) {
      currentTool = currentTool === tool ? ToolType.None : tool;
    }
  
    function handleCanvasClick(event: MouseEvent) {
        // Check if we have a non-passive annotation, and set all to passive
        const wasActive = annotations.some(a => a.state !== AnnotationState.Passive);
        annotations = annotations.map(a => ({
            ...a,
            state: AnnotationState.Passive
        }));
        // If was just active, return after setting all to passive
        if (wasActive) return;
        
        // If wasn't active, use currentTool
        if (currentTool !== ToolType.Text) return;
        
        canvasRect = canvas.getBoundingClientRect();
        const x = event.clientX - canvasRect.left;
        const y = event.clientY - canvasRect.top;

        createTextBox(x, y);
    }
  
    function createTextBox(x: number, y: number) {
      const id = `textbox-${Date.now()}`;
      const newAnnotation: TextAnnotation = {
        author: name,
        id,
        type: 'text',
        text: '',
        state: AnnotationState.Passive,
        code: currentCode,
        x: x - 5,
        y: y - 5,
        width: 100,
        height: 30,
        pageNum,
        fontSize: 16,
        fontFamily: 'Helvetica',
      };
      
      annotations = [...annotations, newAnnotation];
      return newAnnotation;

    }
  
    function deleteTextBox(id: string) {
      annotations = annotations.filter(ann => ann.id !== id);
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
        const currentPage = pages[pageNum - 1];

        const pageAnnotations = annotations.filter(a => a.pageNum === pageNum);
        for (const annotation of pageAnnotations) {
          if (isTextAnnotation(annotation)) {
            await saveTextAnnotation(annotation, pdfLibDoc, currentPage);
          }
        }

        const modifiedPdfBytes = await pdfLibDoc.save();
        const blob = new Blob([modifiedPdfBytes], { type: 'application/pdf' });
        const formData = new FormData();
        formData.append('pdfFile', blob, 'annotated-document.pdf');
        await fetch(`?/saveAnnotations`, {
            method: 'POST',
            body: formData
        });
        isSaving = false;
      } catch (error) {
        console.error('Error saving PDF:', error);
      }
    }

    let isSidebarVisible = true;

    function toggleSidebar() {
        isSidebarVisible = !isSidebarVisible;
    }

    onMount(async () => {
      try {
        isLoading = true;
        const pdfjs = await loadPdfJs();
        ctx = canvas.getContext('2d');
        
        // Add cache bust to pdfURL to prevent browser from using cached version
        // TODO: this is a hack, find a better way
        const pdfUrlWithCacheBust = `${data.pdfURL}?t=${Date.now()}`;
        const response = await fetch(pdfUrlWithCacheBust);
        const pdfBytes = await response.arrayBuffer();
        const loadedPdf = await pdfjs.getDocument(pdfBytes).promise;
        pdfDoc = loadedPdf;
        pageCount = loadedPdf.numPages;
        
        renderPage(pageNum);
        isLoading = false;
      } catch (error) {
        console.error('Error initializing PDF viewer:', error);
      }
    });

    // use cheeseAnalysis2 for sidebar and create map from pagenum to array of recommendations
    let cheeseAnalysis: Record<number, any[]> = {};
    const a = JSON.parse(JSON.stringify(cheeseAnalysis2));
    for (let i = 1; i <= 10; i++) {
      cheeseAnalysis[i] = a.filter((a: any) => parseInt(a.source_page) === i);
    }
</script>

<div class="page-layout">
  <header class="header">
      <div class="toolbar">
          <button class="icon-button" on:click={toggleSidebar} title="Toggle Sidebar">
              {#if isSidebarVisible}
                  <PanelLeftClose />
              {/if}
              {#if !isSidebarVisible}
                  <PanelLeftOpen />
              {/if}
          </button>
          <div class="navigation">
              <button class="icon-button" on:click={onPrevPage} disabled={pageNum <= 1}>
                  <ChevronLeft />
              </button>
              <span>Page {pageNum} of {pageCount}</span>
              <button class="icon-button" on:click={onNextPage} disabled={pageNum >= pageCount}>
                  <ChevronRight />
              </button>
          </div>
          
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
              
              <button 
                  class="icon-button" 
                  on:click={handleSave}
                  title="Save PDF"
              >
                  <Save />
              </button>

              <div class="profile-icon">
                <ProfileIcon name={name}/>
              </div>

          </div>
      </div>
  </header>

  <main class="main-content">
      {#if isSidebarVisible}
      {@const inputAnalysis = cheeseAnalysis[pageNum]}
          <Sidebar 
            bind:checkedCodeTypes={checkedCodeTypes}
            annotations = {annotations.filter(a => a.pageNum === pageNum).filter(isTextAnnotation).filter(a => checkedCodeTypes[a.code])} 
            cheeseAnalysis2={inputAnalysis}
          />
      {/if}
    
      {#if isLoading}
        <div class="loading-indicator">Loading...</div>
      {/if}

      <div class="pdf-viewer" class:with-sidebar={isSidebarVisible}>
          <div class="canvas-container" role="presentation">
              {#if isLoading}
                  <div class="loading-indicator">Loading...</div>
              {/if}
              <canvas 
                  bind:this={canvas}
                  on:click={handleCanvasClick}
              />
              
              <div class="text-box-container" bind:this={textBoxContainer}>
                  {#each annotations.filter(a => a.pageNum === pageNum).filter(isTextAnnotation).filter(a => checkedCodeTypes[a.code]) as annotation (annotation.id)}
                      <TextBox bind:data={annotation} onDelete={deleteTextBox} />
                  {/each}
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
      background-color: #ff8888;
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

  .navigation, 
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

  .canvas-container {
      position: relative;
      width: fit-content;
      margin: 0 auto;
  }

  canvas {
      border: 1px solid #ccc;
  }

  .text-box-container {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
  }

  .loading-indicator {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
  }
</style>