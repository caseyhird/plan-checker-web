import * as db from '$lib/server/supabase_database.js';
import type { PageServerLoad, RequestEvent } from './$types.d.ts';

export const load: PageServerLoad = async ({ params }: RequestEvent) => {
    let project = await db.getProject(params.id ?? '');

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
