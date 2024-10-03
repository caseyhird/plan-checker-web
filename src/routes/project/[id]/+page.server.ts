import * as db from '$lib/server/database.js';
import type { PageServerLoad } from './$types.d.ts';

export const load: PageServerLoad = async ({ params, cookies }) => {
	let userid = 1;// cookies.get('userid');

    let project = db.getProject(userid, parseInt(params.id));
    if (!project) {
        return {
            status: 404,
            error: 'Project not found'
        }
    }

	return { project };
}
