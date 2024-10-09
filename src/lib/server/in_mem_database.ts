import { type ProjectType } from "$lib/shared/schema.js";
import { deleteTempFile } from "./in_mem_file_storage.js";

const db: Set<ProjectType> = new Set();

db.add({
    id: '1',
    userId: 1,
    name: "Riverwalk Condominiums",
    description: "5-story, 50-unit residential condominium building with ground-floor retail space and underground parking. Features include private balconies, rooftop deck, and community room.",
    status: "Active",
    creation_time: new Date("2024-08-12"),
    analysis: "The building's main entrance ramp does not meet ADA slope requirements (max 1:12). The ground-floor retail space lacks accessible seating areas. Only 5% of units meet ADA accessibility standards (required 10%). Rooftop deck lacks accessible routes and seating areas. Parking garage lacks van-accessible parking spaces.",
    image_urls: [
        "https://images.unsplash.com/photo-1721244653580-79577d2822a2?q=80&w=3172&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/photo-1721244653585-9a60e4c7a12e?q=80&w=1908&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/photo-1721244653652-268631ec049a?q=80&w=3462&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
});
db.add({
    id: '2',
    userId: 1,
    name: "Liberty Elementary School Addition",
    description: "10,000 sq. ft. addition to existing elementary school, including six classrooms, administrative offices, and accessible restrooms.",
    status: "Active",
    creation_time: new Date("2024-07-14"),
    analysis: "New classrooms and administrative offices meet ADA clear floor space requirements. Accessible restrooms meet ADA standards, including grab bars and lowered sinks. Ramps connecting addition to existing school meet ADA slope requirements. However, tactile signage is missing from classroom doors. No adaptable seating provided in assembly areas.",
    image_urls: [
        "https://images.unsplash.com/photo-1721244654392-9c912a6eb236?q=80&w=3458&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/photo-1721244653627-90b840127a7a?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/photo-1721244654394-36a7bc2da288?q=80&w=3417&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
});
db.add({
    id: '3',
    userId: 1,
    name: "Downtown Marriott Hotel Renovation",
    description: "Renovation of existing 200-room hotel, including updated lobby, meeting spaces, fitness center, and accessibility upgrades to guest rooms and public areas.",
    status: "Active",
    creation_time: new Date("2024-01-08"),
    analysis: "Renovated lobby meets ADA requirements for circulation paths and reception desk height. Accessible guest rooms meet ADA standards, including roll-in showers. Fitness center lacks accessible equipment. Meeting spaces lack assistive listening systems. Some public areas (e.g., pool deck) lack accessible routes.",
    image_urls: [
        "https://images.divisare.com//images/dpr_3.0,f_auto,q_auto,w_200/v1626079214/fo3zpqo9vjwhmy1iv1fy/max-von-werz-arquitectos-cesar-bejar-rodrigo-chapa-baja-club-hotel.jpg",
        "https://imagist3ds.com/wp-content/uploads/imagist3ds-hotel-interior-design-services-architectural-plan.jpg",
        "https://images.adsttc.com/media/images/5e9e/4e15/b357/652a/3c00/0d28/large_jpg/SINCERE-C_%E4%B8%80%E5%B1%82%E5%B9%B3%E9%9D%A2%E5%9B%BE%EF%BC%8Cfloor_plan_of_first_floor.jpg?1587432973"
    ],
});
db.add({
    id: '4',
    userId: 1,
    name: "Oakwood Senior Living Community",
    description: "New construction of 80-unit assisted living facility with private units, common areas, and on-site amenities including dining, library, and physical therapy spaces.",
    status: "Active",
    creation_time: new Date("2023-10-18"),
    analysis: "Private units meet ADA accessibility standards, including clear floor space. Common areas (dining, library) meet ADA requirements. Physical therapy space lacks accessible equipment. Some exterior routes lack curb ramps. Insufficient van-accessible parking.",
    image_urls: [
        "https://cdnassets.hw.net/dims4/GG/ed9aa1d/2147483647/resize/480x%3E/quality/90/?url=https%3A%2F%2Fcdnassets.hw.net%2F0a%2F60%2Fd39528604875b458b8a6caaefd79%2Fsaint-elizabeth-green-house-project-plan.jpg", 
        "https://www.bentonhouse.com/senior-living-sugar-hill-ga/wp-content/uploads/sites/25/2018/06/SUG-T1FloorplanFlyerQF.jpg",
        "https://www.watermarkcommunities.com/Watermark/media/images/Communities/Summit%20Senior%20Living/Living%20Choices/Floorplans/KSL-AL1bdrm-657%E2%80%8A%C3%97%E2%80%8A791-Floorplans.jpg",
    ],
});
db.add({
    id: '5',
    userId: 2,
    name: "Project 3",
    description: "Description 3",
    status: "Active",
    creation_time: new Date("2023-10-18"),
    analysis: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    image_urls: ["https://picsum.photos/200/300"],
});

// Name and input will be typed in during demo
// Analysis will be "generated" so this dummy one is attached in the demo
const DUMMY_NAME = "Willow Creek Estates";
const DUMMY_DESCRIPTION = "20-unit single-family residential development with detached homes ranging from 1,500 to 2,500 sq. ft. Features include private driveways, garages, and backyard patios.";
const DUMMY_ANALYSIS = "Insufficient Accessible Units: Only 2 units (10%) meet ADA accessibility standards, whereas 20% are required. Inadequate Curb Ramps: Curb ramps at unit entrances lack required slope (1:12) and width (36\"). No Visual Alarms: No visual alarms provided for smoke detectors and doorbells. Inaccessible Patios: Patio entrances lack ramps or lift systems. Insufficient Clear Floor Space: Some units lack clear floor space (min 60\" diameter) in bedrooms and bathrooms.";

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

export function deleteProject(projectid: string): boolean {
    const project = Array.from(db).find((project: ProjectType) => project.id === projectid);
    if (project) {
        db.delete(project);
        return true;
    }
    return false;
}

export function updateProjectAnalysis(userid: number, projectid: string, analysis: string): ProjectType | undefined {
	const project = getProject(projectid);
	if (project) {
		project.analysis = analysis;

        // Delete in memory files
        project.image_urls.forEach((image_url: string) => {
            if (image_url.startsWith("http")) {
                return;
            }
            deleteTempFile(image_url);
        });
	}
    return project;
}