import { newProjectSchema, type ProjectType } from "$lib/shared/schema.js";

const db: Set<ProjectType> = new Set();

db.add({
    id: '1',
    userId: 1,
    name: "Riverwalk Condominiums",
    description: "5-story, 50-unit residential condominium building with ground-floor retail space and underground parking. Features include private balconies, rooftop deck, and community room.",
    status: "Active",
    createdAt: new Date("2024-08-12"),
    analysis: "The building's main entrance ramp does not meet ADA slope requirements (max 1:12). The ground-floor retail space lacks accessible seating areas. Only 5% of units meet ADA accessibility standards (required 10%). Rooftop deck lacks accessible routes and seating areas. Parking garage lacks van-accessible parking spaces.",
    images: ["https://picsum.photos/200/300", "https://picsum.photos/200/300", "https://picsum.photos/200/300", "https://picsum.photos/200/300"],
});
db.add({
    id: '2',
    userId: 1,
    name: "Liberty Elementary School Addition",
    description: "10,000 sq. ft. addition to existing elementary school, including six classrooms, administrative offices, and accessible restrooms.",
    status: "Active",
    createdAt: new Date("2024-07-14"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: ["https://picsum.photos/200/300", "https://picsum.photos/200/300", "https://picsum.photos/200/300"],
});
db.add({
    id: '3',
    userId: 1,
    name: "Downtown Marriott Hotel Renovation",
    description: "Renovation of existing 200-room hotel, including updated lobby, meeting spaces, fitness center, and accessibility upgrades to guest rooms and public areas.",
    status: "Active",
    createdAt: new Date("2024-01-08"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: ["https://picsum.photos/200/300"],
});
db.add({
    id: '4',
    userId: 1,
    name: "Oakwood Senior Living Community",
    description: "New construction of 80-unit assisted living facility with private units, common areas, and on-site amenities including dining, library, and physical therapy spaces.",
    status: "Active",
    createdAt: new Date("2023-10-18"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: ["https://picsum.photos/200/300"],
});
db.add({
    id: '5',
    userId: 2,
    name: "Project 3",
    description: "Description 3",
    status: "Active",
    createdAt: new Date("2023-10-18"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    images: ["https://picsum.photos/200/300"],
});

export function getProjects(userid: number): ProjectType[] {
	return Array.from(db).filter((project: ProjectType) => project.userId === userid);
}

export function getProject(projectid: string): ProjectType | undefined {
    return Array.from(db).find((project: ProjectType) => project.id === projectid);
}

export function createProject(project: ProjectType): ProjectType | undefined {
    const id = crypto.randomUUID();
    project.id = id;
	db.add(project);
    return getProject(id);
}

export function deleteProject(userid: number, projectid: string): void {
    const project = Array.from(db).find((project: ProjectType) => project.id === projectid);
    if (project) {
        db.delete(project);
    }
}

export function updateProjectAnalysis(userid: number, projectid: string, analysis: string): ProjectType | undefined {
	const project = getProject(projectid);
	if (project) {
		project.analysis = analysis;
	}
    return project;
}