import type { RequestEvent } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import type { ProfileType } from '$lib/db/types.js';
import { getProfile } from '$lib/db/read_api.server.js';

// allow for header to be used in any page
export const load = async ({ locals }: RequestEvent) => {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

	return {
		profile: profile,
	};
};
