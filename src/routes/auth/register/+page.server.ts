import type { RequestEvent } from '@sveltejs/kit';
import { redirect, fail } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';

export const actions = {
    default: async ({ request }: RequestEvent) => {
        // TODO: validate form
		const formData = await request.formData();
        console.log(formData);

        const email = formData.get('email');
        const password = formData.get('password');
        if (!email || !password) {
            return fail(400, { error: 'Email and password are required' });
        }

        // TODO: need table for other info, e.g. name
        const { data, error } = await supabase.auth.signUp({
            email: email as string,
            password: password as string,
        });

        if (error) {
            return fail(500, { error: error.message });
        }

        // TODO: login as this user
        
        return redirect(303, '/');
    }
};