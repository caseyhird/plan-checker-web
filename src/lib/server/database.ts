import svelteLogo from "$lib/images/svelte-logo.svg";
import svelteWelcome from "$lib/images/svelte-welcome.png";
import githubLogo from "$lib/images/github.svg";
import type { projectSchema } from "$lib/shared/schema.js";
import { z } from "zod";

type ProjectType = z.infer<typeof projectSchema>;
const db: Set<ProjectType> = new Set();

db.add({
    id: '1',
    userId: 1,
    name: "Project 1",
    description: "Description 1",
    status: "Active",
    price: 499.99,
    sales: 25,
    createdAt: new Date("2023-07-12"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: [svelteLogo, svelteWelcome, githubLogo],
});
db.add({
    id: '2',
    userId: 1,
    name: "Project 2",
    description: "Description 2",
    status: "Active",
    price: 129.99,
    sales: 100,
    createdAt: new Date("2023-10-18"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: [svelteLogo, svelteWelcome, githubLogo],
});
db.add({
    id: '3',
    userId: 2,
    name: "Project 3",
    description: "Description 3",
    status: "Active",
    price: 129.99,
    sales: 100,
    createdAt: new Date("2023-10-18"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: [svelteLogo, svelteWelcome, githubLogo],
});

export function getProjects(userid: number) {
	return Array.from(db).filter((project: ProjectType) => project.userId === userid);
}

export function getProject(projectid: string) {
    return Array.from(db).find((project: ProjectType) => project.id === projectid);
}

export function createProject(userid: number, name: string, description: string) {
    const id = crypto.randomUUID();
	db.add({
        id,
        userId: userid,
        name,
        description,
        status: "Active",
        price: 0,
        sales: 0,
        createdAt: new Date(),
        analysis: "",
        images: [svelteLogo, svelteWelcome, githubLogo],
    });

    return getProject(id);
}

export function deleteProject(userid: number, projectid: string) {
    const project = Array.from(db).find((project: ProjectType) => project.id === projectid);
    if (project) {
        db.delete(project);
    }
}

export function updateProjectAnalysis(userid: number, projectid: string, analysis: string) {
	const project = getProject(projectid);
	if (project) {
		project.analysis = analysis;
	}
    return project;
}