import { error } from '@sveltejs/kit';
import type { RequestEvent } from './$types.d.ts';
import { getProject } from '$lib/ent/projects/read_api.server.js';
import { getProfile } from '$lib/ent/profiles/read_api.server.js';
import { fail } from '@sveltejs/kit';
import { replaceFile } from '$lib/server/supabase_file_storage.js';

export async function load({ params, locals }: RequestEvent) {
    try {
        if (!locals.user) {
            throw error(401, 'Unauthorized: User not logged in');
        }
        const profile = await getProfile(locals.user.id);
        if (!profile) {
            throw error(404, 'Profile not found');
        }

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
            // TODO: jsut grab from url on client?
            projectId: params.id,
            pdfURL,
            name: profile.firstName + ' ' + profile.lastName,
            analysis: project.analysis,
        };
    } catch (err) {
        console.error(err);
        throw error(404, 'PDF not found');
    }
}

export const actions = {
    saveAnnotations: async ({ request, params, locals }: RequestEvent) => {
        if (!locals.user) {
            return fail(401, { error: 'Unauthorized: User not logged in' });
        }

        if (!params.id) {
            return fail(400, { error: 'Project ID is required' });
        }

        const formData = await request.formData();
        const newPdfFile = formData.get('pdfFile');
        if (!(newPdfFile instanceof File)) {
            return fail(400, { error: 'No PDF file provided' });
        }
    
        const project = await getProject(params.id);
        if (!project) {
            return fail(404, { error: `Project ${params.id} not found` });
        }
    
        if (!project.fileUrls || project.fileUrls.length === 0) {
            return fail(404, { error: `No files found for project ${params.id}` });
        }
        // TODO: handle multiple files
        if (project.fileUrls.length > 1) {
            return fail(404, { error: `Multiple files found for project ${params.id}` });
        }
    
        const pdfURL = project.fileUrls[0];
        if (!pdfURL.endsWith('.pdf')) {
            return fail(404, { error: `First file for project ${params.id} is not a PDF` });
        }
    
        // TODO: save filename to db instead of url
        const filename = pdfURL.split('/').slice(-2).join('/');
        if (!filename) {
            return fail(404, { error: `Failed to parse filename from url ${pdfURL} for project ${params.id}` });
        }

        await replaceFile(filename, newPdfFile);
    }
}