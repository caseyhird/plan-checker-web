import { getProjectsForOwner, getProjectsForCollaborator } from '$lib/db/read_api.server.js';
import { createProject } from '$lib/db/write_api.server.js';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { newProjectZodSchema } from '$lib/db/types.js';
import { type NewProjectType, type ProjectType } from '$lib/db/types.js';
import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { saveFiles } from '$lib/server/supabase_file_storage.js';		
import { startAnalysisTask } from '$lib/server/ml_api.js';
import { getPotentialCollaborators, getProfile } from '$lib/db/read_api.server.js';
import type { ProfileType } from '$lib/db/types.js';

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

		const fileUrls = await saveFiles(form.data.files, locals.user.id);

		let project: NewProjectType = {
			...form.data,
			analysis: "", // TODO: otherwise defaults to [] which pydantic doesn't like
			name: "", // TODO: currently pydantic assumes nonnull
			fileUrls,
			ownerId: locals.user.id // TODO: handle with db default?
		};
		const new_project = await createProject(project);
		if (!new_project) {
			return fail(500, { error: 'Failed to create project' });
		}

		// TODO: remove this once we have templates set up
		const templateID = "99f9a18e-a518-4b22-8716-49dbc6c5bec1";
		// const templateID = "a6199824-32c2-47b4-a4a7-3650deaadb37";

		const useMLAPI = import.meta.env.VITE_ML_API_USE_API === 'true';
		if (useMLAPI) {
			console.log("starting analysis task for project", new_project.id);
			const analysisTask = await startAnalysisTask(new_project.id, templateID);
			console.log("analysis task started for project", new_project.id);
			if (analysisTask?.error) {
				return fail(500, { error: analysisTask.error });
			}
		}

		console.log("redirecting to project", new_project.id);

		throw redirect(303, `/project/${new_project.id}`);
    }
};