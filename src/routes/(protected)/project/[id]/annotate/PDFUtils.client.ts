import { PDFDocument, PDFPage } from "pdf-lib";
import { type TextAnnotation } from "./types.client.js";

// Constants for html to pdf conversion
const PDF_X_ADJUSTMENT = -22;
const PDF_Y_ADJUSTMENT = -3;

export async function saveTextAnnotation(annotation: TextAnnotation, pdfLibDoc: PDFDocument, currentPage: PDFPage) {
    const rotation = currentPage.getRotation();
    const font = await pdfLibDoc.embedFont(annotation.fontFamily);

    // Convert HTML content to lines of text
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = annotation.text;

    // Replace <br> tags with newlines
    tempDiv.innerHTML = tempDiv.innerHTML.replace(/<br>/gi, '\n');

    // Get plain text with preserved newlines
    const text = tempDiv.innerText;
    const lines = text.split('\n');

    // Calculate line height based on font size
    const lineHeight = annotation.fontSize * 1.2; // Matches CSS line-height: 1.2

    // Calculate text width constraints
    const maxWidth = annotation.width - 8; // Subtract padding (4px on each side)

    // Keep track of the total lines rendered (including wrapped lines)
    let totalLinesRendered = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        
        // Word wrap the line if it's too long
        const words = line.split(' ');
        let currentLine = '';
        
        for (let word of words) {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const width = font.widthOfTextAtSize(testLine, annotation.fontSize);
            
            if (width > maxWidth && currentLine) {
                // Draw the current line
                let pdfX = 0;
                let pdfY = 0;
                
                // TODO: handle other rotations
                switch (rotation.angle) {
                    case 270:
                        pdfX = currentPage.getWidth() - (annotation.y + totalLinesRendered * lineHeight) + PDF_X_ADJUSTMENT;
                        pdfY = currentPage.getHeight() - annotation.x + PDF_Y_ADJUSTMENT;
                        break;
                    default:
                        throw new Error(`Unsupported rotation: ${rotation}`);
                }
                
                currentPage.drawText(currentLine, {
                    x: pdfX,
                    y: pdfY,
                    size: annotation.fontSize,
                    font: font,
                    rotate: rotation
                });
                
                currentLine = word;
                totalLinesRendered++;
            } else {
                currentLine = testLine;
            }
        }

        // Draw the last line
        if (currentLine) {
            let pdfX = 0;
            let pdfY = 0;
            
            switch (rotation.angle) {
                case 270:
                    pdfX = currentPage.getWidth() - (annotation.y + totalLinesRendered * lineHeight) + PDF_X_ADJUSTMENT;
                    pdfY = currentPage.getHeight() - annotation.x + PDF_Y_ADJUSTMENT;
                    break;
                default:
                    throw new Error(`Unsupported rotation: ${rotation}`);
            }
            
            currentPage.drawText(currentLine, {
                x: pdfX,
                y: pdfY,
                size: annotation.fontSize,
                font: font,
                rotate: rotation
            });
        }

        // Only add an extra line space between paragraphs (original input lines)
        if (i < lines.length - 1) {
            totalLinesRendered++;
        }
    }
}