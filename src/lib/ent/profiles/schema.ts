import { foreignKey } from "drizzle-orm/pg-core";
import { pgSchema, pgTable, uuid, text, timestamp, unique } from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import { profilesToProjects } from "../profilesToProjects/schema.js";
import { projects } from "../projects/schema.js";

// This is hardcoded to allow us to reference the auth schema
// See https://github.com/supabase/supabase/issues/19883#issuecomment-2094656180
const authSchema = pgSchema('auth');
const usersInAuth = authSchema.table('users', {
	id: uuid('id').primaryKey(),
});
export const usersInAuthRelations = relations(usersInAuth, ({many}) => ({
	profiles: many(profiles),
}));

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
			foreignColumns: [usersInAuth.id],
			name: "profiles_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
		profilesIdKey: unique("profiles_id_key").on(table.id),
	}
});
export const profilesRelations = relations(profiles, ({one, many}) => ({
	projects: many(projects),
	usersInAuth: one(usersInAuth, {
		fields: [profiles.id],
		references: [usersInAuth.id]
	}),
	profilesToProjects: many(profilesToProjects),
}));	

export type ProfileType = typeof profiles.$inferSelect;