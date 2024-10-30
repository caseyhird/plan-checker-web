import { db } from "../db.server.js";
import { profilesToProjects } from "./schema.js";

export const addCollaboratorToProject = async (projectId: string, collaboratorId: string): Promise<boolean> => {
    try {
        await db.insert(profilesToProjects).values({ profileId: collaboratorId, projectId });
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
};  