import { deleteProject } from '$lib/ent/projects/write_api.server.js';
import type { RequestEvent } from './$types.d.ts';

// TODO: Implement this
export async function DELETE({ params }: RequestEvent) {
	await deleteProject(params.id ?? '');	
	return new Response(null, { status: 204 });
}