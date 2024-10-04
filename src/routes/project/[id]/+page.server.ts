import * as db from '$lib/server/database.js';
import type { PageServerLoad } from './$types.d.ts';
import { superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { projectSchema } from '$lib/shared/schema.js';

export const load: PageServerLoad = async ({ params }) => {
    let db_project = db.getProject(params.id);
    let project = await superValidate(db_project, zod(projectSchema));

    if (!project) {
        return {
            status: 404,
            error: 'Project not found'
        }
    }

	return { 
        project: project.data
    };
}
