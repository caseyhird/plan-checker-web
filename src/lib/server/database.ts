import svelteLogo from "$lib/images/svelte-logo.svg";
import svelteWelcome from "$lib/images/svelte-welcome.png";
import githubLogo from "$lib/images/github.svg";

// In a real app, this data would live in a database,
// rather than in memory. But for now, we cheat.
const db = new Map();

export interface Project {
    id: number;
    name: string;
    description: string;
    status: string;
    price: string;
    sales: number;
    createdAt: string;
    analysis: string;
    images: string[];
}

db.set(
    1,
    [
        {
            id: 1,
            name: "Project 1",
            description: "Description 1",
            status: "Active",
            price: "$499.99",
            sales: 25,
            createdAt: "2023-07-12",
            analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
            images: [svelteLogo, svelteWelcome, githubLogo],
        },
        {
            id: 2,
            name: "Project 2",
            description: "Description 2",
            status: "Active",
            price: "$129.99",
            sales: 100,
            createdAt: "2023-10-18",
            analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
            images: [svelteLogo, svelteWelcome, githubLogo],
        }
    ]
);
db.set(
    2,
    [
        {
            id: 3,
            name: "Project 3",
            description: "Description 3",
            status: "Active",
            price: "$129.99",
            sales: 100,
            createdAt: "2023-10-18",
            analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
            images: [svelteLogo, svelteWelcome, githubLogo],
        }
    ]
);

export function getProjects(userid: number) {
	return db.get(userid);
}

export function getProject(userid: number, projectid: number) {
    const projects = db.get(userid);
    return projects.find((project: Project) => project.id === projectid);
}

export function createProject(userid: number, name: string, description: string) {
	const projects = db.get(userid);

	projects.push({
		id: crypto.randomUUID(),
		name,
		description,
		status: "Active",
		createdAt: new Date(),
	});

	db.set(userid, projects);
}

export function deleteProject(userid: number, projectid: number) {
	const projects = db.get(userid);
	const index = projects.findIndex((project: Project) => project.id === projectid);

	if (index !== -1) {
		projects.splice(index, 1);
	}

	db.set(userid, projects);
}

export function updateProjectAnalysis(userid: number, projectid: number, analysis: string) {
	const projects = db.get(userid);
	const index = projects.findIndex((project: Project) => project.id === projectid);

	if (index !== -1) {
		projects[index].analysis = analysis;
	}

	db.set(userid, projects);
}