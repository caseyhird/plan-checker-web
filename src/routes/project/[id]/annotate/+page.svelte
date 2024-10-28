<script lang="ts">
    import { onMount } from 'svelte';
    import { Type, Image, Save, ChevronLeft, ChevronRight } from 'lucide-svelte';
    import type { PDFDocumentProxy } from 'pdfjs-dist';
    import { type PDFPage, PDFDocument } from 'pdf-lib';
    import { type AnnotationBase, type TextAnnotation, isTextAnnotation, AnnotationState } from './types.client.js';
    import TextBox from './TextBox.svelte';
    
    export let url = '/plans_5214DiamnondHts.pdf';
    // export let url = '/test_vertical.pdf';

    // Constants for html to pdf conversion
    const PDF_X_ADJUSTMENT = -22;
    const PDF_Y_ADJUSTMENT = -3;
    
    // PDF viewer
    let canvas: HTMLCanvasElement;
    let ctx: CanvasRenderingContext2D | null = null;
    let pdfDoc: PDFDocumentProxy | null = null;
    let pageNum = 1;
    let pageRendering = false;
    let pageNumPending: number | null = null;
    let scale = 1;
    let pageCount = 0;

    // Annotations
    let currentTool = 'none';
    let annotations: AnnotationBase[] = [];
    
    // Mouse position tracking
    let canvasRect = { left: 0, top: 0 };
    
    // Container for text boxes
    let textBoxContainer: HTMLElement | null = null;
    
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
      pageNum--;
      queueRenderPage(pageNum);
    }
  
    function onNextPage() {
      if (pageNum >= pageCount) return;
      pageNum++;
      queueRenderPage(pageNum);
    }
  
    function handleToolSelect(tool: string) {
      currentTool = currentTool === tool ? 'none' : tool;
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
        if (currentTool !== 'text') return;
        
        canvasRect = canvas.getBoundingClientRect();
        const x = event.clientX - canvasRect.left;
        const y = event.clientY - canvasRect.top;

        createTextBox(x, y);
    }
  
    function createTextBox(x: number, y: number) {
      const id = `textbox-${Date.now()}`;
      const newAnnotation: TextAnnotation = {
        id,
        type: 'text',
        text: 'Click to edit',
        state: AnnotationState.Passive,
        x: x - 5,
        y: y - 5,
        width: 5,
        height: 5,
        pageNum,
        fontSize: 16,
        fontFamily: 'Arial'
      };
      
      annotations = [...annotations, newAnnotation];
      return newAnnotation;
    }
  
    function deleteTextBox(id: string) {
      annotations = annotations.filter(ann => ann.id !== id);
    }

    async function saveTextAnnotation(annotation: TextAnnotation, pdfLibDoc: PDFDocument, currentPage: PDFPage) {
      // TODO: need to adjust positioning for baseline, scale, font, etc.
      const rotation = currentPage.getRotation();

      let pdfX = 0;
      let pdfY = 0;
      switch (rotation.angle) {
        case 270:
          pdfX = currentPage.getWidth() - annotation.y + PDF_X_ADJUSTMENT;
          pdfY = currentPage.getHeight() - annotation.x + PDF_Y_ADJUSTMENT;
          break;
        default:
          throw new Error(`Unsupported rotation: ${rotation}`);
      }

      currentPage.drawText(annotation.text, {
        x: pdfX,
        y: pdfY,
        size: annotation.fontSize,
        font: await pdfLibDoc.embedFont('Helvetica'),
        rotate: rotation
      });
    }
  
    async function handleSave() {
      // TODO: show error if no pdfDoc
      if (!pdfDoc) return;

      try {
        // Refetch pdf. Saving bytes for later causes weird issues, and the file should be browser cached anyway
        const response = await fetch(url);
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
        const newUrl = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = newUrl;
        a.download = 'annotated-document.pdf';
        a.click();
        URL.revokeObjectURL(newUrl);
      } catch (error) {
        console.error('Error saving PDF:', error);
      }
    }
  
    onMount(async () => {
      try {
        const pdfjs = await loadPdfJs();
        ctx = canvas.getContext('2d');
        
        const response = await fetch(url);
        const pdfBytes = await response.arrayBuffer();
        const loadedPdf = await pdfjs.getDocument(pdfBytes).promise;
        pdfDoc = loadedPdf;
        pageCount = loadedPdf.numPages;
        
        renderPage(pageNum);
      } catch (error) {
        console.error('Error initializing PDF viewer:', error);
      }
    });
</script>
  
  <div class="pdf-viewer">
    <div class="toolbar">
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
        <button 
          class="icon-button" 
          class:active={currentTool === 'text'} 
          on:click={() => handleToolSelect('text')}
          title="Add Text"
        >
          <Type />
        </button>
        
        <button 
          class="icon-button" 
          class:active={currentTool === 'image'} 
          on:click={() => handleToolSelect('image')}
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
      </div>
    </div>
    
    <div class="canvas-container" role="presentation">
      <canvas 
        bind:this={canvas}
        on:click={handleCanvasClick}
      />
      
      <div class="text-box-container" bind:this={textBoxContainer}>
        {#each annotations.filter(a => a.pageNum === pageNum).filter(isTextAnnotation) as annotation (annotation.id)}
          <TextBox bind:data={annotation} onDelete={deleteTextBox} />
        {/each}
      </div>
    </div>
  </div>
  
<style>
    .pdf-viewer {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 100%;
      margin: 0 auto;
    }
    
    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem;
      background-color: #f5f5f5;
      border-radius: 0.5rem;
    }
    
    .navigation, .tools {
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
</style>