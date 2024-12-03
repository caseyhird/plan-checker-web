import { pgTable, uuid, timestamp, text, foreignKey } from "drizzle-orm/pg-core";
import { conversations } from "$lib/ent/conversations/schema.js";
import { relations } from "drizzle-orm";

export const messages = pgTable("messages", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	conversationId: uuid("conversation_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	type: text().notNull(),
	content: text().notNull(),
},
(table) => {
	return {
		messagesConversationIdFkey: foreignKey({
			columns: [table.conversationId],
			foreignColumns: [conversations.id],
			name: "messages_conversation_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
	}
});

export const messagesRelations = relations(messages, ({one}) => ({
	conversation: one(conversations, {
		fields: [messages.conversationId],
		references: [conversations.id]
	}),
}));	

export type MessageType = typeof messages.$inferSelect;
export type NewMessageType = typeof messages.$inferInsert;