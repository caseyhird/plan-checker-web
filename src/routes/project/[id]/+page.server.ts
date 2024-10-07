import * as db from '$lib/server/database.js';
import type { PageServerLoad } from './$types.d.ts';

export const load: PageServerLoad = async ({ params }) => {
    let project = db.getProject(params.id);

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
