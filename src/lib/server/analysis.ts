import { updateProjectAnalysis } from "./database.js";
import { type Project } from '../shared/schema.js';

export async function getAnalysis(userid: number, project: Project) {
    // TODO: add real model API
    const analysis = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
    
    updateProjectAnalysis(userid, project.id, analysis);
    return project.analysis;
}