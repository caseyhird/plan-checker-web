import { PDFDocument } from 'pdf-lib';
import { error } from '@sveltejs/kit';
import type { RequestEvent } from './$types.d.ts';

export async function load({ params, fetch }: RequestEvent) {
    try {
        // Here you would typically fetch your PDF from a database or file system
        // This is a placeholder for your actual PDF fetching logic
        // Hardcoded for now
        const pdfFileName = "/plans_5214DiamnondHts.pdf";
        // fetch bytes first
        const pdfBytes = await fetch(pdfFileName).then(res => res.arrayBuffer());
        const pdfDoc = await PDFDocument.load(pdfBytes);
        
        // Get basic PDF info
        const pageCount = pdfDoc.getPageCount();
        const pages = pdfDoc.getPages();
        const firstPage = pages[0];
        const { width, height } = firstPage.getSize();

        return {
            pageCount,
            dimensions: { width, height },
            id: params.id
        };
    } catch (err) {
        console.error(err);
        throw error(404, 'PDF not found');
    }
}