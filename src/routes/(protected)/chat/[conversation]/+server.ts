import { getConversation } from "$lib/ent/conversations/read_api.server.js";
import { deleteConversation } from "$lib/ent/conversations/write_api.server.js";
import { fail } from "@sveltejs/kit";
import type { RequestEvent } from "@sveltejs/kit";

export async function DELETE({ params }: RequestEvent) {
	if (!params.conversation) {
		return fail(400, { error: 'Conversation ID is required' });
	}
	const conversation = await getConversation(params.conversation);
	if (!conversation) {
		return fail(404, { error: 'Conversation not found' });
	}

	await deleteConversation(params.conversation);

	return new Response(null, { status: 204 });
}