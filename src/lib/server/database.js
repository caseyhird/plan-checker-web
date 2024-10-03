import svelteLogo from "$lib/images/svelte-logo.svg";

// In a real app, this data would live in a database,
// rather than in memory. But for now, we cheat.
const db = new Map();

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
            image: svelteLogo,
        },
        {
            id: 2,
            name: "Project 2",
            description: "Description 2",
            status: "Active",
            price: "$129.99",
            sales: 100,
            createdAt: "2023-10-18",
            image: svelteLogo,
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
            image: svelteLogo,
        }
    ]
);

export function getProjects(userid) {
	return db.get(userid);
}

export function getProject(userid, projectid) {
    const projects = db.get(userid);
    return projects.find((project) => project.id === parseInt(projectid));
}

export function createProject(userid, name, description) {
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

export function deleteProject(userid, projectid) {
	const projects = db.get(userid);
	const index = projects.findIndex((project) => project.id === projectid);

	if (index !== -1) {
		projects.splice(index, 1);
	}

	db.set(userid, projects);
}