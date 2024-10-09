import * as db from '$lib/server/in_mem_database.js';
import type { RequestEvent } from './$types.d.ts';

// TODO: Implement this
export async function DELETE({ params }: RequestEvent) {
	db.deleteProject(params.id);
	return new Response(null, { status: 204 });
}