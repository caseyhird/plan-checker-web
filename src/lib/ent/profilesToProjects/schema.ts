import { pgTable, uuid, foreignKey, primaryKey } from "drizzle-orm/pg-core";
import { profiles } from "../profiles/schema.js";
import { projects } from "../projects/schema.js";
import { relations } from "drizzle-orm";

export const profilesToProjects = pgTable("profiles_to_projects", {
	profileId: uuid("profile_id").notNull(),
	projectId: uuid("project_id").notNull(),
},
(table) => {
	return {
		profilesToProjectsProfileIdFkey: foreignKey({
			columns: [table.profileId],
			foreignColumns: [profiles.id],
			name: "profiles_to_projects_profile_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
		profilesToProjectsProjectIdFkey: foreignKey({
			columns: [table.projectId],
			foreignColumns: [projects.id],
			name: "profiles_to_projects_project_id_fkey"
		}).onUpdate("cascade").onDelete("cascade"),
		profilesToProjectsPkey: primaryKey({ columns: [table.profileId, table.projectId], name: "profiles_to_projects_pkey"}),
	}
});

export const profilesToProjectsRelations = relations(profilesToProjects, ({one}) => ({
	profile: one(profiles, {
		fields: [profilesToProjects.profileId],
		references: [profiles.id]
	}),
	project: one(projects, {
		fields: [profilesToProjects.projectId],
		references: [projects.id]
	}),
}));