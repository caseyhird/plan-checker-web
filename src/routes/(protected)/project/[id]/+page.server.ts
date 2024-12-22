import { getTempalateItemsWithAnswersForProject, getProject } from '$lib/db/read_api.server.js';
import type { PageServerLoad, RequestEvent } from './$types.d.ts';

export const load: PageServerLoad = async ({ params }: RequestEvent) => {
    let project = await getProject(params.id ?? '');

    if (!project) {
        return {
            status: 404,
            error: 'Project not found'
        }
    }

    const planAnalysisTemplateItemAnswers = await getTempalateItemsWithAnswersForProject(project.id);

	return { 
        project: project,
        planAnalysisTemplateItemAnswers
    };
}
