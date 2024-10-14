import { getProjects } from '$lib/ent/projects/read_api.server.js';
import { createProject } from '$lib/ent/projects/write_api.server.js';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { newProjectZodSchema } from '$lib/ent/projects/schema.js';
import { type NewProjectType, type ProjectType } from '$lib/ent/projects/schema.js';
import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { saveFiles } from '$lib/server/supabase_file_storage.js';		
import { generateAnalysis } from '$lib/server/ml_api.js';

export async function load() {
	const projects: ProjectType[] = await getProjects();
	const newProjectForm = await superValidate(zod(newProjectZodSchema));

	return {
		projects,	
		newProjectForm
	};
}

export const actions = {
    createProject: async ({ request, locals }: RequestEvent) => {
		const formData = await request.formData();
		const form = await superValidate(formData, zod(newProjectZodSchema));

		if (!form.valid) {
			return fail(400, { error: form.errors });
		}

		if (!locals.user) {
			return fail(401, { error: 'Unauthorized: User not logged in' });
		}

		// TODO: make concurrent
		const analysis = await generateAnalysis(form.data.images);
		const imageURLs = await saveFiles(form.data.images, locals.user.id);

		if (analysis?.error) {
			return fail(500, { error: analysis.error });
		}

		let project: NewProjectType = {
			name: form.data.name,
			description: form.data.description,
			analysis: analysis.response,
			image_urls: imageURLs,
		};
		const new_project = await createProject(project);
		if (new_project) {
			throw redirect(303, `/project/${new_project.id}`);
		}
        // TODO: return something?
    }
};