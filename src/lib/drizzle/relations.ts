import { relations } from "drizzle-orm/relations";
import { conversations, messages, profiles, projects, users as usersInAuth, planAnalysisTemplates, planAnalysisTemplateItems, profilesToProjects, planAnalysisTemplateItemAnswers } from "./schema.js";

export const messagesRelations = relations(messages, ({one}) => ({
	conversation: one(conversations, {
		fields: [messages.conversationId],
		references: [conversations.id]
	}),
}));

export const conversationsRelations = relations(conversations, ({one, many}) => ({
	messages: many(messages),
	profile: one(profiles, {
		fields: [conversations.profileId],
		references: [profiles.id]
	}),
}));

export const projectsRelations = relations(projects, ({one, many}) => ({
	profile: one(profiles, {
		fields: [projects.ownerId],
		references: [profiles.id]
	}),
	profilesToProjects: many(profilesToProjects),
	planAnalysisTemplateItemAnswers: many(planAnalysisTemplateItemAnswers),
}));

export const profilesRelations = relations(profiles, ({one, many}) => ({
	projects: many(projects),
	conversations: many(conversations),
	usersInAuth: one(usersInAuth, {
		fields: [profiles.id],
		references: [usersInAuth.id]
	}),
	profilesToProjects: many(profilesToProjects),
}));

export const usersInAuthRelations = relations(usersInAuth, ({many}) => ({
	profiles: many(profiles),
}));

export const planAnalysisTemplateItemsRelations = relations(planAnalysisTemplateItems, ({one, many}) => ({
	planAnalysisTemplate: one(planAnalysisTemplates, {
		fields: [planAnalysisTemplateItems.templateId],
		references: [planAnalysisTemplates.id]
	}),
	planAnalysisTemplateItemAnswers: many(planAnalysisTemplateItemAnswers),
}));

export const planAnalysisTemplatesRelations = relations(planAnalysisTemplates, ({many}) => ({
	planAnalysisTemplateItems: many(planAnalysisTemplateItems),
}));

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

export const planAnalysisTemplateItemAnswersRelations = relations(planAnalysisTemplateItemAnswers, ({one}) => ({
	project: one(projects, {
		fields: [planAnalysisTemplateItemAnswers.projectId],
		references: [projects.id]
	}),
	planAnalysisTemplateItem: one(planAnalysisTemplateItems, {
		fields: [planAnalysisTemplateItemAnswers.templateItemId],
		references: [planAnalysisTemplateItems.id]
	}),
}));