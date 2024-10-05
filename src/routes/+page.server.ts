import * as db from '$lib/server/database.js';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { projectSchema } from '$lib/shared/schema.js';
import { fail } from '@sveltejs/kit';

export async function load() {
	let userid = 1;// cookies.get('userid');

	const projects = db.getProjects(userid);
	const newProjectForm = await superValidate(zod(projectSchema));

	return {
		projects,
		newProjectForm
	};
}

export const actions = {
    createProject: async ({ request }) => {
		const formData = await request.formData();
		console.log(formData);
		const images = formData.getAll('images');
		//console.log(images);
        const form = await superValidate(request, zod(projectSchema));
		//console.log(form.valid);
		if (!form.valid) {
			return fail(400, {
				form,
			});
		}
		throw new Error('Not implemented');
		const userid = 1; // TODO: get userid from cookies
		db.createProject(userid, form.data.name, form.data.description);
        return { form };
    }
};