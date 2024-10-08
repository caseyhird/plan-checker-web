import * as db from '$lib/server/database.js';

export async function DELETE({ params }) {
	await db.deleteProject(params.id);
	return new Response(null, { status: 204 });
}