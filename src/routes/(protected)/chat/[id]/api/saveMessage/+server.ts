import { createMessage } from "$lib/ent/messages/write_api_server.js";
import { fail } from "@sveltejs/kit";
import type { RequestEvent } from "@sveltejs/kit";

export async function POST({ params, request, locals }: RequestEvent) {
    const data = await request.json();
    const type = data.type as string;
    const content = data.content as string;
    const conversationId = params.id;

    if (!conversationId || !type || !content) {
        return fail(400, { error: 'Missing required fields: need conversationId, type, and content' });
    }

    if (!locals.user) {
        return fail(401, { error: 'Unauthorized: User not logged in' });
    }

    const message = await createMessage({ conversationId, content, type });
    if (!message) {
        return fail(500, { error: 'Failed to create message' });
    }

    return new Response(null, { status: 204 });
}