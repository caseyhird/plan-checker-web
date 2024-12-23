import { getProfile, getTemplate, getTemplateItems } from "$lib/db/read_api.server.js";
import type { NewPlanAnalysisTemplateItemType, ProfileType } from "$lib/db/types.js";
import type { RequestEvent } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";
import { zod } from "sveltekit-superforms/adapters";
import { fail, superValidate } from "sveltekit-superforms";
import { newPlanAnalysisTemplateItemZodSchema } from "$lib/db/types.js";
import { createPlanAnalysisTemplateItem } from "$lib/db/write_api.server.js";

export async function load({ locals, params }: RequestEvent) {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

    // TODO: concurrent template and template items
    const templateId = params.id;
    if (!templateId) {
        throw redirect(302, '/templates');
    }
	const template = await getTemplate(templateId);
    const templateItems = await getTemplateItems(templateId);

    const newTemplateItemForm = await superValidate(zod(newPlanAnalysisTemplateItemZodSchema));
    
	return {
		template,
        templateItems,
        newTemplateItemForm
	};
}

export const actions = {
    createTemplateItem: async ({ request, locals, params }) => {
        const formData = await request.formData();
        const form = await superValidate(formData, zod(newPlanAnalysisTemplateItemZodSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		if (!locals.user) {
			return fail(401, { error: 'Unauthorized: User not logged in' });
		}

		const templateId = params.id;
		if (!templateId) {
			return fail(400, { error: 'Template ID is required' });
		}

		const templateItem: NewPlanAnalysisTemplateItemType = {
			...form.data,
			templateId
		}
		const newTemplateItem = await createPlanAnalysisTemplateItem(templateItem);
		if (!newTemplateItem) {
			return fail(500, { error: 'Failed to create template item' });
		}

		return redirect(303, `/templates/${templateId}`);
    }
}