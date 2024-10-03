import * as db from '$lib/server/database.js';

export function load({ params, cookies }) {
	let userid = 1;// cookies.get('userid');

    let project = db.getProject(userid, params.id);
    if (!project) {
        return {
            status: 404,
            error: 'Project not found'
        }
    }

	return {
		project
	};
}
