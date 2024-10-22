import { getProject } from '$lib/ent/projects/read_api.server.js';

export const load = async ({ params }) => {
    let project = await getProject(params.id ?? '');

    if (!project) {
        return {
            status: 404,
            error: 'Project not found'
        }
    }

	return { 
        project: project
    };
}
