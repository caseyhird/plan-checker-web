<script lang="ts">
    import { onMount } from 'svelte';
    import type { PDFDocumentProxy } from 'pdfjs-dist';
  
    export let url = '/plans_5214DiamnondHts.pdf';// 'https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/web/compressed.tracemonkey-pldi-09.pdf';
    
    let canvas: HTMLCanvasElement;
    let ctx: CanvasRenderingContext2D | null = null;
    let pdfDoc: PDFDocumentProxy | null = null;
    let pageNum = 1;
    let pageRendering = false;
    let pageNumPending: number | null = null;
    let scale = 1.5;
    let pageCount = 0;
    
    async function loadPdfJs() {
      const pdfjs = await import('pdfjs-dist');
      // Set worker source
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';// `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;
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
                viewport: viewport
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
  
    onMount(async () => {
      try {
        const pdfjs = await loadPdfJs();
        ctx = canvas.getContext('2d');
        
        const loadedPdf = await pdfjs.getDocument(url).promise;
        pdfDoc = loadedPdf;
        pageCount = loadedPdf.numPages;
        
        renderPage(pageNum);
      } catch (error) {
        console.error('Error initializing PDF viewer:', error);
      }
    });
</script>
  
<div class="pdf-viewer">
    <div class="controls">
        <button on:click={onPrevPage}>Previous</button>
        <button on:click={onNextPage}>Next</button>
        <span>Page: {pageNum} / {pageCount}</span>
    </div>

    <canvas bind:this={canvas}></canvas>
</div>
  
<style>
    .pdf-viewer {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .controls {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    
    canvas {
      border: 1px solid #ccc;
    }
</style>