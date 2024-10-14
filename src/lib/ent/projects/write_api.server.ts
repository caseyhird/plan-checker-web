import { projects, type ProjectType, type NewProjectType, type UpdateProjectType } from './schema.js'
import assert from 'assert';
import { eq } from 'drizzle-orm';
import { db } from '$lib/ent/db.server.js';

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