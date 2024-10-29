import { eq } from 'drizzle-orm'
import { projects, type ProjectType } from './schema.js'
import { db } from '$lib/ent/db.server.js';

export const getProjects = async (userId: string): Promise<ProjectType[]> => {
    try {
        return await db.select().from(projects).where(eq(projects.ownerId, userId));
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return [];
    }
};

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
