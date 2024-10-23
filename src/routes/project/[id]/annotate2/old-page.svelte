
<script lang="ts">
    import { PDFDocument } from 'pdf-lib';
    import { onMount } from 'svelte';
    import type { PDFDocumentProxy } from 'pdfjs-dist';
    let pdfjsLib: typeof import('pdfjs-dist');

    export let data;
    
    let pdfBytes: ArrayBuffer;
    let pdfDoc: PDFDocumentProxy;
    let currentPage = 1;
    let scale = 1;
    let loading = false;

    // Import PDF.js dynamically to avoid SSR issues
    onMount(async () => {
        pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

        await loadPDF();
    });

    async function loadPDF() {
        if (loading || !pdfjsLib) return;
        try {
            loading = true;

            const response = await fetch('/plans_5214DiamnondHts.pdf');
            pdfBytes = await response.arrayBuffer();
            pdfDoc = await pdfjsLib.getDocument({ data: pdfBytes }).promise as PDFDocumentProxy;

            await renderPage(currentPage);
        } catch (err) {
            console.error('Error loading PDF:', err);
        } finally {
            loading = false;
        }
    }

    async function renderPage(pageNumber: number) {
        if (!pdfDoc) return;

        try {
            const page = await pdfDoc.getPage(pageNumber);
            var viewport = page.getViewport({ scale: scale, });
            // Support HiDPI-screens.
            var outputScale = window.devicePixelRatio || 1;

            const canvas = document.getElementById('the-canvas') as HTMLCanvasElement;

            canvas.width = Math.floor(viewport.width * outputScale);
            canvas.height = Math.floor(viewport.height * outputScale);
            canvas.style.width = Math.floor(viewport.width) + "px";
            canvas.style.height =  Math.floor(viewport.height) + "px";

            var transform: number[] = outputScale !== 1
            ? [outputScale, 0, 0, outputScale, 0, 0]
            : [];

            var renderContext = {
                canvasContext: canvas.getContext('2d') as CanvasRenderingContext2D,
                transform: transform,
                viewport: viewport
            };
            await page.render(renderContext).promise;
        } catch (err) {
            console.error('Error rendering page:', err);
        } finally {
            loading = false;
        }
    }

    async function addText(text: string, x: number, y: number) {
        // Load PDF with pdf-lib for editing
        const pdfLibDoc = await PDFDocument.load(pdfBytes);
        const pages = pdfLibDoc.getPages();
        const page = pages[currentPage - 1];
        
        page.drawText(text, {
            x,
            y,
            size: 12
        });

        pdfBytes = await pdfLibDoc.save();
        
        // Reload PDF with PDF.js for rendering
        pdfDoc = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
        await renderPage(currentPage);
    }

    async function savePDF() {
        try {
            // Save the modified PDF - replace with your actual save logic
            await fetch(`/api/pdf/${data.id}`, {
                method: 'PUT',
                body: pdfBytes
            });
        } catch (err) {
            console.error('Error saving PDF:', err);
        }
    }

    function handleZoomIn() {
        scale += 0.25;
        renderPage(currentPage);
    }

    function handleZoomOut() {
        if (scale > 0.5) {
            scale -= 0.25;
            renderPage(currentPage);
        }
    }
</script>

<div class="container mx-auto p-4">
    <div class="mb-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold">PDF Editor</h1>
        <div class="flex gap-2">
            <button 
                class="bg-gray-500 text-white px-4 py-2 rounded"
                on:click={handleZoomOut}
            >
                Zoom Out
            </button>
            <button 
                class="bg-gray-500 text-white px-4 py-2 rounded"
                on:click={handleZoomIn}
            >
                Zoom In
            </button>
            <button 
                class="bg-blue-500 text-white px-4 py-2 rounded"
                on:click={savePDF}
            >
                Save Changes
            </button>
        </div>
    </div>

    <div class="flex gap-4 mb-4">
        <button 
            class="px-4 py-2 border rounded"
            disabled={currentPage === 1 || loading}
            on:click={() => currentPage > 1 && renderPage(--currentPage)}
        >
            Previous
        </button>
        <span>Page {currentPage} of {data.pageCount}</span>
        <button 
            class="px-4 py-2 border rounded"
            disabled={currentPage === data.pageCount || loading}
            on:click={() => currentPage < data.pageCount && renderPage(++currentPage)}
        >
            Next
        </button>
    </div>

    <div class="border rounded p-4 overflow-auto">
        {#if loading}
            <div class="flex justify-center items-center h-64">
                <span class="text-gray-500">Loading...</span>
            </div>
        {:else}
            <canvas 
                id="the-canvas"
                class="border mx-auto"
            />
        {/if}
    </div>
</div>