import { getProfile, getTemplate, getTemplateItems } from "$lib/db/read_api.server.js";
import type { ProfileType } from "$lib/db/types.js";
import type { RequestEvent } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";

export async function load({ locals, params }: RequestEvent) {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

    // TODO: concurrent template and template items
    const templateId = params.id;
    if (!templateId) {
        throw redirect(302, '/templates');
    }
	const template = await getTemplate(templateId);
    const templateItems = await getTemplateItems(templateId);
    
	return {
		template,
        templateItems
	};
}
