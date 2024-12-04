import type { RequestEvent } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import type { ProfileType } from '$lib/ent/profiles/schema.js';
import { getProfile } from '$lib/ent/profiles/read_api.server.js';
import { getConversationsForProfile } from '$lib/ent/conversations/read_api.server.js';

export const load = async ({ locals, params }: RequestEvent) => {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

    const conversations = await getConversationsForProfile(locals.user.id);
	const sortedConversations = conversations.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
	const selectedConversationID = params.id;

	return {
		profile,
		conversations: sortedConversations,
		selectedConversationID,
	};
};