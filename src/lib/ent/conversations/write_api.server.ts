import assert from 'assert';
import { db } from '$lib/ent/db.server.js';
import { conversations, type NewConversationType, type ConversationType } from './schema.js';
import { eq } from 'drizzle-orm';

export const createConversation = async (conversation: NewConversationType): Promise<ConversationType | null> => {
    try {
        const data = await db.insert(conversations).values(conversation).returning();
        assert(data.length === 1, 'Expected exactly one conversation to be created');
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
};

export const deleteConversation = async (conversationId: string): Promise<void> => {
    await db.delete(conversations).where(eq(conversations.id, conversationId));
};  