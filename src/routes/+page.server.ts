import * as inMemDb from '$lib/server/in_mem_database.js';
import * as supabaseDb from '$lib/server/supabase_database.js';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { newProjectSchema } from '$lib/shared/zod_schema.js';
import { type NewProjectType, type ProjectType } from '$lib/shared/drizzle_schema.js';
import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { saveTempFiles } from '$lib/server/in_mem_file_storage.js';
import { generateAnalysis } from '$lib/server/ml_api.js';

export async function load() {
	let userid = 1;// cookies.get('userid');

	const projects: ProjectType[] = await supabaseDb.getProjects();
	const newProjectForm = await superValidate(zod(newProjectSchema));

	return {
		projects,	
		newProjectForm
	};
}

export const actions = {
    createProject: async ({ request }: RequestEvent) => {
		const formData = await request.formData();
		const form = await superValidate(formData, zod(newProjectSchema));

		if (!form.valid) {
			return fail(400, { error: form.errors });
		}

		// TODO: make concurrent
		const analysis = await generateAnalysis(form.data.images);
		const imageURLs = await saveTempFiles(form.data.images);

		if (analysis?.error) {
			return fail(500, { error: analysis.error });
		}

		let project: NewProjectType = {
			id: crypto.randomUUID(),
			name: form.data.name,
			description: form.data.description,
			analysis: analysis.response,
			creation_time: new Date(),
			image_urls: imageURLs,
		};
		const new_project = inMemDb.createProject(project);
		if (new_project) {
			throw redirect(303, `/project/${new_project.id}`);
		}
        // TODO: return something?
    }
};