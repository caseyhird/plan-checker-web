import { getProject } from '$lib/ent/projects/read_api.server.js';
import { deleteProject } from '$lib/ent/projects/write_api.server.js';
import { deleteFile } from '$lib/server/supabase_file_storage.js';
import type { RequestEvent } from './$types.d.ts';

// TODO: Implement this
export async function DELETE({ params }: RequestEvent) {
	// TODO: Delete files from Supabase storage
	const project = await getProject(params.id ?? '');
	if (!project) {
		return new Response(null, { status: 404 });
	}

	await deleteProject(params.id ?? '');
	return new Response(null, { status: 204 });
}