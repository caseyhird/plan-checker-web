import { foreignKey } from "drizzle-orm/pg-core";
import { pgSchema, pgTable, uuid, text, timestamp, unique } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// This is hardcoded to allow us to reference the auth schema
// See https://github.com/supabase/supabase/issues/19883#issuecomment-2094656180
const authSchema = pgSchema('auth');
const users = authSchema.table('users', {
	id: uuid('id').primaryKey(),
});

export const profiles = pgTable("profiles", {
	id: uuid().default(sql`auth.uid()`).primaryKey().notNull(),
	firstName: text("first_name"),
	lastName: text("last_name"),
	creationTime: timestamp("creation_time", { withTimezone: true, mode: 'string' }).default(sql`(now() AT TIME ZONE 'utc'::text)`).notNull(),
},
(table) => {
	return {
		profilesIdFkey: foreignKey({
			columns: [table.id],
			foreignColumns: [users.id],
			name: "profiles_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
		profilesIdKey: unique("profiles_id_key").on(table.id),
	}
});

export type ProfileType = typeof profiles.$inferSelect;