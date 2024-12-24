import assert from 'assert';
import { db } from '$lib/db/db.server.js';
import { conversations, messages, planAnalysisTemplateItems, planAnalysisTemplates, profilesToProjects, projects } from '$lib/drizzle/schema.js';
import { eq } from 'drizzle-orm';
import { type NewConversationType, type ConversationType, type NewMessageType, type MessageType, type UpdateProjectType, type ProjectType, type NewProjectType, type NewPlanAnalysisTemplateType, type PlanAnalysisTemplateType, type PlanAnalysisTemplateItemType, type NewPlanAnalysisTemplateItemType } from './types.js';

/* Conversations */
export const createConversation = async (conversation: NewConversationType): Promise<ConversationType | null> => {
    try {
        const data = await db.insert(conversations).values(conversation).returning();
        assert(data.length === 1, 'Expected exactly one conversation to be created');
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
};

export const deleteConversation = async (conversationId: string): Promise<void> => {
    await db.delete(conversations).where(eq(conversations.id, conversationId));
};

/* Messages */
export const createMessage = async (message: NewMessageType): Promise<MessageType | null> => {
    const data = await db.insert(messages).values(message).returning();
    assert(data.length === 1, 'Expected exactly one message to be created');
    return data[0];
}

/* Profiles to Projects */
export const addCollaboratorToProject = async (projectId: string, collaboratorId: string): Promise<boolean> => {
    try {
        await db.insert(profilesToProjects).values({ profileId: collaboratorId, projectId });
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
};

/* Projects */
// TODO: add user id to project
export const createProject = async (project: NewProjectType): Promise<ProjectType | null> => {
    try {
        const data = await db.insert(projects).values(project).returning();
        assert(data.length === 1, 'Expected exactly one project to be created');
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
};

export const deleteProject = async (projectid: string): Promise<boolean> => {
    try {
        await db.delete(projects).where(eq(projects.id, projectid));
        return true;
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return false;
    }
};

export const updateProject = async (project: UpdateProjectType): Promise<ProjectType | null> => {
    try {
        const data = await db.update(projects).set(project).where(eq(projects.id, project.id)).returning();
        assert(data.length === 1, 'Expected exactly one project to be updated');
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
}

/* Plan Analysis Templates */
export const createPlanAnalysisTemplate = async (template: NewPlanAnalysisTemplateType): Promise<PlanAnalysisTemplateType | null> => {
    const data = await db.insert(planAnalysisTemplates).values(template).returning();
    assert(data.length === 1, 'Expected exactly one plan analysis template to be created');
    return data[0];
}

/* Plan Analysis Template Items */
export const createPlanAnalysisTemplateItem = async (item: NewPlanAnalysisTemplateItemType): Promise<PlanAnalysisTemplateItemType | null> => {
    const data = await db.insert(planAnalysisTemplateItems).values(item).returning();
    assert(data.length === 1, 'Expected exactly one plan analysis template item to be created');
    return data[0];
}

export const deletePlanAnalysisTemplateItem = async (itemId: string): Promise<boolean> => {
    await db.delete(planAnalysisTemplateItems).where(eq(planAnalysisTemplateItems.id, itemId));
    return true;
}