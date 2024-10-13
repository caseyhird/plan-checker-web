import { eq } from 'drizzle-orm'
import { projects, type ProjectType, type UpdateProjectType } from './schema.js'
import assert from 'assert';
import { db } from '$lib/ent/db.server.js';

export const getProjects = async (): Promise<ProjectType[]> => {
    // TODO: get user id
    try {
        return await db.select().from(projects);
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