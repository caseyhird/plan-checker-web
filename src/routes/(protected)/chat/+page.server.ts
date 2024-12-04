import { createConversation } from "$lib/ent/conversations/write_api.server.js";
import { createMessage } from "$lib/ent/messages/write_api_server.js";
import { fail, redirect, type RequestEvent } from "@sveltejs/kit";

export const actions = {
    startConversation: async ({ request, locals }: RequestEvent) => {
		const formData = await request.formData();
        const messageContent = formData.get('message') as string;
        if (!messageContent) {
            return fail(400, { error: 'Message content is required' });
        }
        
        if (!locals.user) {
			return fail(401, { error: 'Unauthorized: User not logged in' });
		}

        // TODO: generate title
        // for now generate random title
        const title = crypto.randomUUID();
        const conversation = await createConversation({profileId: locals.user.id, title});
        
		if (!conversation) {
			return fail(500, { error: 'Failed to create conversation' });
		}

        const message = await createMessage({conversationId: conversation.id, content: messageContent, type: "user"});
        if (!message) {
            return fail(500, { error: 'Failed to create message' });
        }

        // TODO: send message to agent

        throw redirect(303, `/chat/${conversation.id}`);
    }
};