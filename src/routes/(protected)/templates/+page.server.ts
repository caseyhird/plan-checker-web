import { getProfile, getTemplates } from "$lib/db/read_api.server.js";
import type { ProfileType } from "$lib/db/types.js";
import type { RequestEvent } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";

export async function load({ locals }: RequestEvent) {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

	const templates = await getTemplates();
    
	return {
		templates
	};
}
