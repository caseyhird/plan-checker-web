import * as db from '$lib/server/database.js';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { newProjectSchema, type ProjectType } from '$lib/shared/schema.js';
import { fail, redirect } from '@sveltejs/kit';
import { saveTempFiles } from '$lib/server/temp_files.js';
import { generateAnalysis } from '$lib/server/ml_api.js';
export async function load() {
	let userid = 1;// cookies.get('userid');

	const projects: ProjectType[] = db.getProjects(userid);
	const newProjectForm = await superValidate(zod(newProjectSchema));

	return {
		projects,	
		newProjectForm
	};
}

export const actions = {
    createProject: async ({ request }) => {
		// TODO: remove dummy 3 sec timeout
		await new Promise(resolve => setTimeout(resolve, 1500));


		const formData = await request.formData();
		const form = await superValidate(formData, zod(newProjectSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		// make concurrent
		const analysis = await generateAnalysis(form.data.images);
		const imageURLs = await saveTempFiles(form.data.images);

		if (analysis?.error) {
			return fail(500, { form, error: analysis.error });
		}

		let project: ProjectType = {
			...form.data,
			userId: 1, // TODO: get userid from cookies
			analysis: analysis.response,
			images: imageURLs,
		};
		const new_project = db.createProject(project);
		if (new_project) {
			throw redirect(303, `/project/${new_project.id}`);
		}
        // TODO: return something?
    }
};