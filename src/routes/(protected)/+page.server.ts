import { getProjectsForOwner, getProjectsForCollaborator } from '$lib/ent/projects/read_api.server.js';
import { createProject } from '$lib/ent/projects/write_api.server.js';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { newProjectZodSchema } from '$lib/ent/projects/schema.js';
import { type NewProjectType, type ProjectType } from '$lib/ent/projects/schema.js';
import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { saveFiles } from '$lib/server/supabase_file_storage.js';		
import { generateAnalysis, type AnalysisResult } from '$lib/server/ml_api.js';
import { getPotentialCollaborators, getProfile } from '$lib/ent/profiles/read_api.server.js';
import type { ProfileType } from '$lib/ent/profiles/schema.js';

export async function load({ locals }: RequestEvent) {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

	const ownerProjects: {project: ProjectType, owner: {id: string, name: string}}[] = (await getProjectsForOwner(locals.user.id)).map(project => ({
		project,
		owner: {
			id: profile.id,
			name: (profile.firstName ?? '') + ' ' + (profile.lastName ?? '')
		}
	}));
	const collaboratorProjects: {project: ProjectType, owner: {id: string, name: string}}[] = await getProjectsForCollaborator(locals.user.id);
	const potentialCollaborators = await getPotentialCollaborators(locals.user.id);

	const newProjectForm = await superValidate(zod(newProjectZodSchema));

	return {
		profile,
		ownerProjects,
		collaboratorProjects,
		newProjectForm,
		potentialCollaborators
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
		let analysis: AnalysisResult;
		const useMLAPI = import.meta.env.VITE_ML_API_USE_API === 'true';
		if (useMLAPI) {
			analysis = await generateAnalysis(form.data.files);
		} else {
			// CHEESE
			analysis = { response: "cheese", error: null };
		}
		const fileUrls = await saveFiles(form.data.files, locals.user.id);

		if (analysis?.error) {
			return fail(500, { error: analysis.error });
		}

		let project: NewProjectType = {
			name: form.data.name,
			description: form.data.description,
			analysis: analysis.response,
			fileUrls,
			ownerId: locals.user.id // TODO: handle with db default?
		};
		const new_project = await createProject(project);
		if (new_project) {
			throw redirect(303, `/project/${new_project.id}`);
		}
        // TODO: return something?
    }
};