import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { createConversation } from '$lib/ent/conversations/write_api.server.js';

export async function POST({ locals }: RequestEvent) {
	if (!locals.user) {
		return fail(401, { error: 'Unauthorized' });
	}

	const conversation = await createConversation({ profileId: locals.user.id });
	if (!conversation) {
		return fail(500, { error: `Failed to create conversation` });
	}

	// return new conversation id
	return new Response(JSON.stringify({ id: conversation.id }), {
		headers: { 'Content-Type': 'application/json' },
	});
}
