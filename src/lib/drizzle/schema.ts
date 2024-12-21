import { pgTable, foreignKey, uuid, timestamp, text, json, unique, primaryKey, pgSchema } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// This is hardcoded to allow us to reference the auth schema
// See https://github.com/supabase/supabase/issues/19883#issuecomment-2094656180
const usersSchema = pgSchema('auth');
export const users = usersSchema.table('users', {
	id: uuid('id').primaryKey(),
});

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

export const planAnalysisTemplates = pgTable("plan_analysis_templates", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	name: text(),
});

export const projects = pgTable("projects", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	name: text(),
	description: text(),
	creationTime: timestamp("creation_time", { withTimezone: true, mode: 'string' }).default(sql`(now() AT TIME ZONE 'utc'::text)`),
	analysis: json().default(""),
	fileUrls: text("file_urls").array(),
	ownerId: uuid("owner_id").default(sql`auth.uid()`).notNull(),
	address: text(),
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

export const planAnalysisTemplateItems = pgTable("plan_analysis_template_items", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	templateId: uuid("template_id").notNull(),
	type: text().notNull(),
	content: text().notNull(),
	question: text(),
	title: text(),
},
	(table) => {
		return {
			planAnalysisTemplateItemsTemplateIdFkey: foreignKey({
				columns: [table.templateId],
				foreignColumns: [planAnalysisTemplates.id],
				name: "plan_analysis_template_items_template_id_fkey"
			}).onUpdate("cascade").onDelete("cascade"),
		}
	});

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
			profilesToProjectsPkey: primaryKey({ columns: [table.profileId, table.projectId], name: "profiles_to_projects_pkey" }),
		}
	});

export const planAnalysisTemplateItemAnswers = pgTable("plan_analysis_template_item_answers", {
	projectId: uuid("project_id").notNull(),
	templateItemId: uuid("template_item_id").notNull(),
	answer: text(),
	reasoning: text(),
	recommendation: text(),
	status: text(),
},
	(table) => {
		return {
			planAnalysisTemplateItemAnswersProjectIdFkey: foreignKey({
				columns: [table.projectId],
				foreignColumns: [projects.id],
				name: "plan_analysis_template_item_answers_project_id_fkey"
			}).onUpdate("cascade").onDelete("cascade"),
			planAnalysisTemplateItemAnswersTemplateItemIdFkey: foreignKey({
				columns: [table.templateItemId],
				foreignColumns: [planAnalysisTemplateItems.id],
				name: "plan_analysis_template_item_answers_template_item_id_fkey"
			}).onUpdate("cascade").onDelete("cascade"),
			planAnalysisTemplateItemAnswersPkey: primaryKey({ columns: [table.projectId, table.templateItemId], name: "plan_analysis_template_item_answers_pkey" }),
		}
	});