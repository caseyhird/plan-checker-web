import { conversations, messages, planAnalysisTemplateItemAnswers, planAnalysisTemplateItems, planAnalysisTemplates, profiles, projects } from "$lib/drizzle/schema.js";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

/* Conversations */
export type ConversationType = typeof conversations.$inferSelect;
export type NewConversationType = typeof conversations.$inferInsert;

/* Messages */
export type MessageType = typeof messages.$inferSelect;
export type NewMessageType = typeof messages.$inferInsert;

/* Profiles */
export type ProfileType = typeof profiles.$inferSelect;

/* Projects */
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
	})
	.extend({
		files: z.array(z.instanceof(File)),
		templateId: z.string().optional(),
	});

/* Plan Analysis Templates */
export type PlanAnalysisTemplateType = typeof planAnalysisTemplates.$inferSelect;
export type NewPlanAnalysisTemplateType = typeof planAnalysisTemplates.$inferInsert;
export const newPlanAnalysisTemplateZodSchema = createInsertSchema(planAnalysisTemplates);

/* Plan Analysis Template Items */
export type PlanAnalysisTemplateItemType = typeof planAnalysisTemplateItems.$inferSelect;
export type NewPlanAnalysisTemplateItemType = typeof planAnalysisTemplateItems.$inferInsert;
export const newPlanAnalysisTemplateItemZodSchema = createInsertSchema(planAnalysisTemplateItems)
	.omit({
		id: true,
		templateId: true,
	});

/* Plan Analysis Template Item Answers */
export type PlanAnalysisTemplateItemAnswerType = typeof planAnalysisTemplateItemAnswers.$inferSelect;
