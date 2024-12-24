import { getTemplateItem } from '$lib/db/read_api.server.js';
import { deletePlanAnalysisTemplateItem } from '$lib/db/write_api.server.js';
import { fail } from '@sveltejs/kit';
import type { RequestEvent } from './$types.d.ts';

export async function DELETE({ params }: RequestEvent) {
	if (!params.id) {
		return fail(400, { error: 'Template ID is required' });
	}
	const template = await getTemplateItem(params.id);
	if (!template) {
		return fail(404, { error: 'Template not found' });
	}

	await deletePlanAnalysisTemplateItem(params.id);

	return new Response(null, { status: 204 });
}