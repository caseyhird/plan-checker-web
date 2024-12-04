import { getConversation } from "$lib/ent/conversations/read_api.server.js";
import { deleteConversation } from "$lib/ent/conversations/write_api.server.js";
import { fail } from "@sveltejs/kit";
import type { RequestEvent } from "@sveltejs/kit";

export async function DELETE({ params }: RequestEvent) {
	if (!params.id) {
		return fail(400, { error: 'Conversation ID is required' });
	}
	const conversation = await getConversation(params.id);
	if (!conversation) {
		return fail(404, { error: 'Conversation not found' });
	}

	await deleteConversation(params.id);

	return new Response(null, { status: 204 });
}