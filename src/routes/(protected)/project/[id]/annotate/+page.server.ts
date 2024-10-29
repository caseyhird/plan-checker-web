import { error } from '@sveltejs/kit';
import type { RequestEvent } from './$types.d.ts';
import { getProject } from '$lib/ent/projects/read_api.server.js';

export async function load({ params }: RequestEvent) {
    try {
        const project = await getProject(params.id);
        if (!project) {
            throw error(404, `Project ${params.id} not found`);
        }
        // TODO: handle multiple files
        const pdfURL = project.fileUrls?.[0];
        if (!pdfURL) {
            throw error(404, `PDF not found for project ${params.id}`);
        }
        if (!pdfURL.endsWith('.pdf')) {
            throw error(404, `First file for project ${params.id} is not a PDF`);
        }

        return {
            pdfURL,
        };
    } catch (err) {
        console.error(err);
        throw error(404, 'PDF not found');
    }
}