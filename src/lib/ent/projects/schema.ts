import { sql } from "drizzle-orm";
import { pgTable, text, uuid, timestamp, json, foreignKey } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { profiles } from "../profiles/schema.js";

export const projects = pgTable("projects", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	name: text(),
	description: text(),
	creationTime: timestamp("creation_time", { withTimezone: true, mode: 'string' }).default(sql`(now() AT TIME ZONE 'utc'::text)`),
	analysis: json(),
	fileUrls: text("file_urls").array(),
	ownerId: uuid("owner_id").default(sql`auth.uid()`).notNull(),
	address: text(),
	zoningDistricts: text("zoning_districts").array(),
	heightBulkDistricts: text("height_bulk_districts").array(),
	specialUseDistricts: text("special_use_districts").array(),
},
(table) => {
	return {
		projectsUserIdFkey1: foreignKey({
			columns: [table.ownerId],
			foreignColumns: [profiles.id],
			name: "projects_user_id_fkey1"
		}).onUpdate("cascade").onDelete("cascade"),
	}
});

// TypeScript types
export type ProjectType = typeof projects.$inferSelect;
export type NewProjectType = typeof projects.$inferInsert;
// id is required, all other fields are optional
export type UpdateProjectType = Partial<Omit<NewProjectType, 'id'>> & { id: string };

// Zod schema
// NOTE: seems arrays are not supported by drizzle-zod right now https://github.com/drizzle-team/drizzle-orm/issues/1609
export const newProjectZodSchema = createInsertSchema(projects)
	.omit({
		id: true,
		creationTime: true,
		fileUrls: true,
		zoningDistricts: true,
		heightBulkDistricts: true,
		specialUseDistricts: true
	})
	.extend({
		files: z.array(z.instanceof(File)),
		zoningDistricts: z.array(z.string()),
		heightBulkDistricts: z.array(z.string()),
		specialUseDistricts: z.array(z.string()),
	});
