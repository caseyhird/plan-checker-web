import { getConversationWithMessages } from '$lib/ent/conversations/read_api.server.js';
import { getProfile } from '$lib/ent/profiles/read_api.server.js';
import type { ProfileType } from '$lib/ent/profiles/schema.js';
import { redirect, type RequestEvent } from '@sveltejs/kit';

export async function load({ locals, params }: RequestEvent) {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

    const conversationID = params.conversation;
    if (!conversationID) {
        throw redirect(302, '/chat');
    }

    const conversation = await getConversationWithMessages(conversationID);
    if (!conversation) {
        throw redirect(302, '/chat');
    }

	return {
		profile,
		conversation,
	};
}