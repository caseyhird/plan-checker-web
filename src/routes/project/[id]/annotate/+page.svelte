<script lang="ts">
    import { onMount } from 'svelte';
    import { Type, Image, Save, ChevronLeft, ChevronRight, X } from 'lucide-svelte';
    import type { PDFDocumentProxy } from 'pdfjs-dist';
    import { type PDFPage, PDFDocument } from 'pdf-lib';
    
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
    
    // Annotation types
    interface AnnotationBase {
        id: string;
        type: string;
        pageNum: number;
        x: number;
        y: number;
        width: number;
        height: number;
    }
    type TextAnnotation = AnnotationBase & {
        type: 'text';
        text: string;
        fontSize: number;
        fontFamily: string;
    };
    function isTextAnnotation(annotation: AnnotationBase): annotation is TextAnnotation {
        return annotation.type === 'text';
    }

    // Annotation states
    let currentTool = 'none';
    let annotations: AnnotationBase[] = [];
    // "focused" when hovering over
    let focusedAnnotation: AnnotationBase | null = null;
    // "selected" when clicking on
    let selectedAnnotation: AnnotationBase | null = null;
    // "active" when already selected and clicking on
    let activeAnnotation: AnnotationBase | null = null;
    /*
      TODO:
      - when clicking elsewhere on canvas, turn off active annotation
      - if no active annotation, use currentTool

      - when not focused, selected, or active. 
      - border and resizers hidden, not editable

      - focus goes on when mouse goes over, and off when mouse leaves
      - When in focus, border is shown, can move

      - selected goes on when clicking, and off when clicking elsewhere
      - when selected, border, resizers, and delete button are shown

      - active goes on when clicking when already selected, and off when clicking elsewhere
      - when active, border shown
      - resizers and delete button hidden
      - content is editable
    */
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let dragOffset = { x: 0, y: 0 };

    // Resize states
    let isResizing = false;
    let resizeAnnotation: TextAnnotation | null = null;
    let resizeHandle: string | null = null;
    let prevResizeStep = { x: 0, y: 0 };
    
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
  
    function handleCanvasMouseDown(event: MouseEvent) {
      if (currentTool !== 'text') return;
      
      canvasRect = canvas.getBoundingClientRect();
      const x = event.clientX - canvasRect.left;
      const y = event.clientY - canvasRect.top;

      const newAnnotation = createTextBox(x, y);
      handleResizeMouseDown(event, newAnnotation, 'bottom-right');
    }

    function handleMouseMove(event: MouseEvent) {
      if (isResizing && resizeAnnotation) {
        handleResizingAnnotationMouseMove(event);
      } else if (isDragging && activeAnnotation) {
        handleDraggingAnnotationMouseMove(event);
      }
    }
  
    function handleDraggingAnnotationMouseMove(event: MouseEvent) {
      const deltaX = event.clientX - dragStart.x;
      const deltaY = event.clientY - dragStart.y;
      
      annotations = annotations.map(ann => 
          ann.id === activeAnnotation?.id
          ? {
              ...ann,
              x: ann.x + deltaX,
              y: ann.y + deltaY
              }
          : ann
      );
      
      dragStart = {
          x: event.clientX,
          y: event.clientY
      };
    }
  
    function handleMouseUp() {
      isDragging = false;
      stopResizing();
    }

    function createTextBox(x: number, y: number) {
      const id = `textbox-${Date.now()}`;
      const newAnnotation: TextAnnotation = {
        id,
        type: 'text',
        text: 'Click to edit',
        x: x - 5,
        y: y - 5,
        width: 5,
        height: 5,
        pageNum,
        fontSize: 16,
        fontFamily: 'Arial'
      };
      
      annotations = [...annotations, newAnnotation];
      activeAnnotation = newAnnotation;
      return newAnnotation;
    }

    function handleTextBoxMouseDown(event: MouseEvent, annotation: any) {
      if (currentTool !== 'text') return;
      
      isDragging = true;
      activeAnnotation = annotation;
      
      const textBoxElement = textBoxContainer?.querySelector(`#${annotation.id}`);
      if (!textBoxElement) return;
      const rect = textBoxElement.getBoundingClientRect();
      
      dragStart = {
        x: event.clientX,
        y: event.clientY 
      };
      
      dragOffset = {
        x: dragStart.x - rect.left,
        y: dragStart.y - rect.top
      };
      
      event.stopPropagation();
    }

    function handleResizeMouseDown(event: MouseEvent, annotation: TextAnnotation, handle: string) {
      if (currentTool !== 'text') return;
      
      resizeAnnotation = annotation;
      resizeHandle = handle;
      prevResizeStep = {
        x: event.clientX,
        y: event.clientY
      };
      startResizing();
      
      event.stopPropagation();
    }

    function handleResizingAnnotationMouseMove(event: MouseEvent) {
      if (!isResizing || !resizeAnnotation) return;
        
      const annotation = resizeAnnotation;
      const handle = resizeHandle;
        
      // TODO: top-left and bottom-left can move the whole box
      switch (handle) {
        case 'top-left':
          annotation.x += event.clientX - prevResizeStep.x;
          annotation.y += event.clientY - prevResizeStep.y;
          annotation.width += prevResizeStep.x - event.clientX;
          annotation.height += prevResizeStep.y - event.clientY;
          break;
        case 'bottom-left':
          annotation.x += event.clientX - prevResizeStep.x;
          annotation.width += prevResizeStep.x - event.clientX;
          annotation.height += event.clientY - prevResizeStep.y;
          break;
        case 'bottom-right':
          annotation.width += event.clientX - prevResizeStep.x;
          annotation.height += event.clientY - prevResizeStep.y;
          break;
      }

      prevResizeStep = {
        x: event.clientX,
        y: event.clientY
      };
      
      // Update annotation dimensions
      annotations = annotations.map(ann => ann.id === annotation.id ? annotation : ann);
      resizeAnnotation = annotation;
    }

    function startResizing() {
      console.log('startResizing', resizeAnnotation);
      isResizing = true;
      if (!resizeAnnotation) return;
      const textBox = document.getElementById(resizeAnnotation.id);
      if (!textBox) return;
      textBox.classList.add('resizing');
    }

    function stopResizing() {
      console.log('stopResizing');
      isResizing = false;
      if (!resizeAnnotation) return;
      const textBox = document.getElementById(resizeAnnotation.id);
      if (!textBox) return;
      textBox.classList.remove('resizing');
    }

    function handleTextBoxInput(event: Event, annotation: TextAnnotation) {
      annotation.text = (event.target as HTMLElement).innerHTML;
    }

    function handleTextBoxFocus(annotation: TextAnnotation) {
      activeAnnotation = annotation;
      handleToolSelect('text');
    }

    function handleTextBoxBlur() {
      activeAnnotation = null;
      handleToolSelect('none');
    }
  
    function deleteTextBox(id: string) {
      annotations = annotations.filter(ann => ann.id !== id);
      if (activeAnnotation?.id === id) {
        activeAnnotation = null;
      }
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
    
    <div class="canvas-container" role="presentation" on:mousemove={handleMouseMove} on:mouseup={handleMouseUp}>
      <canvas 
        bind:this={canvas}
        on:mousedown={handleCanvasMouseDown}
      />
      
      <div class="text-box-container" bind:this={textBoxContainer}>
        {#each annotations.filter(a => a.pageNum === pageNum).filter(isTextAnnotation) as annotation (annotation.id)}
            <div
              role="textbox"
              tabindex="0"
              id={annotation.id}
              class="text-box"
              class:active={activeAnnotation?.id === annotation.id}
              style="left: {annotation.x}px; top: {annotation.y}px; width: {annotation.width}px; height: {annotation.height}px; font-size: {annotation.fontSize}px; font-family: {annotation.fontFamily};"
              on:mousedown={(e) => handleTextBoxMouseDown(e, annotation)}
            >
              <div
                contenteditable={activeAnnotation?.id === annotation.id}
                class="text-content"
                on:focus={() => handleTextBoxFocus(annotation)}
                on:blur={handleTextBoxBlur}
                on:input={(event) => handleTextBoxInput(event, annotation)}
              >
                {@html annotation.text}
              </div>
              <button 
                class="delete-button"
                on:click={() => deleteTextBox(annotation.id)}
              >
                <X size={16} />
              </button>
              <!-- Resize handles -->
              <div role="button" tabindex="-1" class="resize-handle top-left" on:mousedown={(e) => handleResizeMouseDown(e, annotation, 'top-left')} />
              <div role="button" tabindex="-1" class="resize-handle bottom-left" on:mousedown={(e) => handleResizeMouseDown(e, annotation, 'bottom-left')} />
              <div role="button" tabindex="-1" class="resize-handle bottom-right" on:mousedown={(e) => handleResizeMouseDown(e, annotation, 'bottom-right')} />
            </div>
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
    
    .text-box {
      position: absolute;
      padding: 4px;
      min-width: 100px;
      min-height: 24px;
      pointer-events: all;
      cursor: move;
      background-color: transparent;
      border: 1px solid transparent;
      transition: border-color 0.2s;
    }

    .text-box:hover {
      border-color: #2196f3;
    }
    
    .text-content {
      outline: none;
      min-width: 1em;
      white-space: pre-wrap;
    }
    
    .delete-button {
      position: absolute;
      top: -8px;
      right: -8px;
      width: 16px;
      height: 16px;
      padding: 0;
      border: none;
      background: #ff4444;
      color: white;
      border-radius: 50%;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
    }
    
    .text-box:hover .delete-button {
      display: flex;
    }
    
    .delete-button:hover {
      background: #ff0000;
    }

    .resize-handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background-color: #52abf4;
      border-radius: 50%;
      cursor: se-resize;
      display: none;
    }

    /* Show resize handles only when hovering over .text-box */
    .text-box:hover .resize-handle,
    .text-box.resizing .resize-handle {
      display: block;
    }

    .top-left {
      top: -5px;
      left: -5px;
      cursor: nw-resize;
    }

    .bottom-left {
      bottom: -5px;
      left: -5px;
      cursor: sw-resize;
    }

    .bottom-right {
      bottom: -5px;
      right: -5px;
      cursor: se-resize;
    }
  </style>