import { fail } from '@sveltejs/kit';
import type { RequestEvent } from './$types.d.ts';
import { addCollaboratorToProject } from '$lib/ent/profilesToProjects/write_api.server.js';

export async function POST({ params }: RequestEvent) {
	if (!params.id) {
		return fail(400, { error: 'Project ID is required' });
	}
	if (!params.collaborator) {
		return fail(400, { error: 'Collaborator ID is required' });
	}

	const success = await addCollaboratorToProject(params.id, params.collaborator);
	if (!success) {
		return fail(500, { error: `Failed to add collaborator ${params.collaborator} to project ${params.id}` });
	}

	return new Response(null, { status: 204 });
}