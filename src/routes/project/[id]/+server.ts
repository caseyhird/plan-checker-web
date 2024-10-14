import { getProject } from '$lib/ent/projects/read_api.server.js';
import { deleteProject } from '$lib/ent/projects/write_api.server.js';
import { deleteFile } from '$lib/server/supabase_file_storage.js';
import { fail } from '@sveltejs/kit';
import type { RequestEvent } from './$types.d.ts';

// TODO: Implement this
export async function DELETE({ params }: RequestEvent) {
	if (!params.id) {
		return fail(400, { error: 'Project ID is required' });
	}
	const project = await getProject(params.id);
	if (!project) {
		return fail(404, { error: 'Project not found' });
	}

	// Delete files from Supabase storage
	await Promise.all(project.image_urls?.map(image => deleteFile(image)) ?? []);

	// Delete project metadata from Supabase
	await deleteProject(params.id);

	return new Response(null, { status: 204 });
}