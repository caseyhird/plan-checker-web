import { superValidate } from "sveltekit-superforms";
import { fail } from "@sveltejs/kit";
import { getProfile, getTemplates } from "$lib/db/read_api.server.js";
import type { NewPlanAnalysisTemplateType, ProfileType } from "$lib/db/types.js";
import type { RequestEvent } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";
import { createPlanAnalysisTemplate } from "$lib/db/write_api.server.js";
import { zod } from "sveltekit-superforms/adapters";
import { newPlanAnalysisTemplateZodSchema } from "$lib/db/types.js";

export async function load({ locals }: RequestEvent) {
	if (!locals.user) {
		throw redirect(302, '/auth');
	}

	const profile: ProfileType | null = await getProfile(locals.user.id);
	if (!profile) {
		throw redirect(302, '/auth');
	}

	const templates = await getTemplates();
	const newTemplateForm = await superValidate(zod(newPlanAnalysisTemplateZodSchema));
    
	return {
		templates,
		newTemplateForm
	};
}

export const actions = {
    createTemplate: async ({ request, locals }: RequestEvent) => {
		const formData = await request.formData();
		const form = await superValidate(formData, zod(newPlanAnalysisTemplateZodSchema	));

		if (!form.valid) {
			return fail(400, { error: form.errors });
		}

		if (!locals.user) {
			return fail(401, { error: 'Unauthorized: User not logged in' });
		}

		let template: NewPlanAnalysisTemplateType = {
			...form.data,
		};
		const new_template = await createPlanAnalysisTemplate(template);
		if (!new_template) {
			return fail(500, { error: 'Failed to create template' });
		}

		throw redirect(303, `/templates`);
    }
};