import * as db from '$lib/server/database.js';

export function load({ cookies }) {
	let userid = 1;// cookies.get('userid');

	return {
		projects: db.getProjects(userid)
	};
}
