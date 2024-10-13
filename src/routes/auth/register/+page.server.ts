import type { RequestEvent } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';

export const actions = {
    default: async ({ request }: RequestEvent) => {
        // TODO: validate form
		const formData = await request.formData();
        console.log(formData);

        // TODO: actually create user
        
        return redirect(303, '/');
    }
};