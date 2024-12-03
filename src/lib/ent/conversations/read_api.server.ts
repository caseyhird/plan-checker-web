import { conversations, type ConversationType } from "./schema.js";
import { messages, type MessageType } from "$lib/ent/messages/schema.js";
import { eq } from "drizzle-orm";
import { db } from "$lib/ent/db.server.js";

export const getConversation = async (conversationId: string): Promise<ConversationType | null> => {
    const data = await db.select().from(conversations).where(eq(conversations.id, conversationId));
    if (data.length === 0) {
        return null;
    }
    return data[0];
}

export const getConversationWithMessages = async (conversationId: string): Promise<ConversationType & { messages: MessageType[] } | null> => {
    const data = await db.select().from(conversations).innerJoin(messages, eq(conversations.id, messages.conversationId)).where(eq(conversations.id, conversationId));
    if (data.length === 0) {
        return null;
    }
    return {
        ...data[0].conversations,
        messages: data.map((item) => item.messages),
    };
}

export const getConversationsForProfile = async (profileId: string): Promise<ConversationType[]> => {
    const data = await db.select().from(conversations).where(eq(conversations.profileId, profileId));
    return data;
}