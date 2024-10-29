import { eq } from 'drizzle-orm'
import { projects, type ProjectType } from './schema.js'
import { db } from '$lib/ent/db.server.js';
import { profilesToProjects } from '../profilesToProjects/schema.js';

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

export const getProjectsForCollaborator = async (collaboratorId: string): Promise<ProjectType[]> => {
    try {
        const results = await db.select().from(projects).innerJoin(
            profilesToProjects, 
            eq(projects.id, profilesToProjects.projectId)
        ).where(eq(profilesToProjects.profileId, collaboratorId));
        
        return results.map((result) => result.projects);
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return [];
    }
};