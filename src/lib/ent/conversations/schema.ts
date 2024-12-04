import { pgTable, uuid, timestamp, foreignKey, text } from "drizzle-orm/pg-core";
import { profiles } from "$lib/ent/profiles/schema.js";
import { relations } from "drizzle-orm";
import { messages } from "../messages/schema.js";

export const conversations = pgTable("conversations", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	profileId: uuid("profile_id").notNull(),
	title: text(),
	address: text(),
	description: text(),
},
(table) => {
	return {
		conversationsProfileIdFkey: foreignKey({
			columns: [table.profileId],
			foreignColumns: [profiles.id],
			name: "conversations_profile_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
	}
});

export const conversationsRelations = relations(conversations, ({one, many}) => ({
	profile: one(profiles, {
		fields: [conversations.profileId],
		references: [profiles.id]
	}),
	messages: many(messages),
}));

export type ConversationType = typeof conversations.$inferSelect;
export type NewConversationType = typeof conversations.$inferInsert;