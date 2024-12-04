import assert from 'assert';
import { db } from '$lib/ent/db.server.js';
import { messages, type NewMessageType, type MessageType } from './schema.js';

export const createMessage = async (message: NewMessageType): Promise<MessageType | null> => {
    const data = await db.insert(messages).values(message).returning();
    assert(data.length === 1, 'Expected exactly one message to be created');
    return data[0];
}