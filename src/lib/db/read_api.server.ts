import { conversations, profiles, projects, profilesToProjects, planAnalysisTemplateItemAnswers, planAnalysisTemplateItems, planAnalysisTemplates } from "$lib/drizzle/schema.js";
import { messages } from "$lib/drizzle/schema.js";
import { eq, ne } from "drizzle-orm";
import { db } from "$lib/db/db.server.js";
import { type ConversationType, type MessageType, type PlanAnalysisTemplateItemAnswerType, type PlanAnalysisTemplateItemType, type PlanAnalysisTemplateType, type ProfileType, type ProjectType } from "./types.js";

/* Conversations */
export const getConversation = async (conversationId: string): Promise<ConversationType | null> => {
    const data = await db.select().from(conversations).where(eq(conversations.id, conversationId));
    if (data.length === 0) {
        return null;
    }
    return data[0];
}

export const getConversationWithMessages = async (conversationId: string): Promise<ConversationType & { messages: MessageType[] } | null> => {
    const data = await db.select().from(conversations).innerJoin(messages, eq(conversations.id, messages.conversationId)).where(eq(conversations.id, conversationId));
    if (data.length === 0) {
        return null;
    }
    return {
        ...data[0].conversations,
        messages: data.map((item) => item.messages),
    };
}

export const getConversationsForProfile = async (profileId: string): Promise<ConversationType[]> => {
    const data = await db.select().from(conversations).where(eq(conversations.profileId, profileId));
    return data;
}

/* Profiles */
export const getProfile = async (id: string): Promise<ProfileType | null> => {
    try {
        const data = await db.select().from(profiles).where(eq(profiles.id, id));
        if (data.length === 0) {
            return null;
        }
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
};

// TODO: only colab with people in your organization
export const getPotentialCollaborators = async (id: string): Promise<{ id: string, name: string }[]> => {
    const data = await db.select().from(profiles).where(ne(profiles.id, id));
    return data.map(profile => ({
        id: profile.id,
        name: profile.firstName + ' ' + profile.lastName
    }));
}

/* Projects */
export const getProject = async (id: string): Promise<ProjectType | null> => {
    try {
        const data = await db.select().from(projects).where(eq(projects.id, id));
        if (data.length === 0) {
            return null;
        }
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
};

export const getProjectsForOwner = async (ownerId: string): Promise<ProjectType[]> => {
    try {
        return await db.select().from(projects).where(eq(projects.ownerId, ownerId));
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return [];
    }
};

export const getProjectsForCollaborator = async (collaboratorId: string): Promise<{ project: ProjectType, owner: { id: string, name: string } }[]> => {
    try {
        // get project owner name as well
        const results = await db.select().from(projects).innerJoin(
            profilesToProjects,
            eq(projects.id, profilesToProjects.projectId)
        ).where(eq(profilesToProjects.profileId, collaboratorId))
            .innerJoin(profiles, eq(projects.ownerId, profiles.id));

        return results.map((result) => ({
            project: result.projects,
            owner: {
                id: result.profiles.id,
                name: (result.profiles.firstName ?? '') + ' ' + (result.profiles.lastName ?? '')
            }
        }));
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return [];
    }
};

/* Templates */
export const getTemplates = async (): Promise<PlanAnalysisTemplateType[]> => {
    return await db.select().from(planAnalysisTemplates);
}

export const getTemplate = async (id: string): Promise<PlanAnalysisTemplateType | null> => {
    const data = await db.select().from(planAnalysisTemplates).where(eq(planAnalysisTemplates.id, id));
    if (data.length === 0) {
        return null;
    }
    return data[0];
}

/* Template Items */
export const getTemplateItems = async (templateId: string): Promise<PlanAnalysisTemplateItemType[]> => {
    return await db.select().from(planAnalysisTemplateItems).where(eq(planAnalysisTemplateItems.templateId, templateId));
}

export const getTemplateItem = async (id: string): Promise<PlanAnalysisTemplateItemType | null> => {
    const data = await db.select().from(planAnalysisTemplateItems).where(eq(planAnalysisTemplateItems.id, id));
    if (data.length === 0) {
        return null;
    }
    return data[0];
}

/* Plan Analysis Template Item Answers */
export const getTempalateItemsWithAnswersForProject = async (projectId: string): Promise<{plan_analysis_template_items: PlanAnalysisTemplateItemType, plan_analysis_template_item_answers: PlanAnalysisTemplateItemAnswerType}[]> => {
    // get all answers for this project, joined with the template item for that answer
    const data = await db.select().from(planAnalysisTemplateItemAnswers).innerJoin(planAnalysisTemplateItems, eq(planAnalysisTemplateItemAnswers.templateItemId, planAnalysisTemplateItems.id)).where(eq(planAnalysisTemplateItemAnswers.projectId, projectId));
    return data;
}