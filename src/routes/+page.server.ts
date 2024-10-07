import * as db from '$lib/server/database.js';
import { superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { newProjectSchema, type ProjectType } from '$lib/shared/schema.js';
import { fail } from '@sveltejs/kit';
import { saveTempFiles } from '$lib/server/temp_files.js';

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
		const formData = await request.formData();
		const form = await superValidate(formData, zod(newProjectSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		const imageURLs = await saveTempFiles(form.data.images);

		let project: ProjectType = {
			...form.data,
			userId: 1, // TODO: get userid from cookies
			images: imageURLs,
		};
		db.createProject(project);
        // TODO: return something?
    }
};