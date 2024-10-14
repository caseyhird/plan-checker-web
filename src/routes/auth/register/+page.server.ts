import type { RequestEvent } from '@sveltejs/kit';
import { redirect, fail } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';
import { ACCESS_TOKEN_COOKIE_NAME } from '$lib/auth/utils.js';

export const actions = {
    default: async ({ request, cookies }: RequestEvent) => {
        // TODO: validate form
		const formData = await request.formData();

        const email = formData.get('email');
        const password = formData.get('password');
        const firstName = formData.get('first_name');
        const lastName = formData.get('last_name');
        if (!email || !password || !firstName || !lastName) {
            return fail(400, { error: 'Email, password, first name, and last name are required' });
        }

        // TODO: validate using profiles schema
        const { data, error } = await supabase.auth.signUp({
            email: email as string,
            password: password as string,
            options: {
                data: {
                  first_name: firstName as string,
                  last_name: lastName as string,
                },
            },
        });

        if (error) {
            return fail(500, { error: error.message });
        }
        if (!data.session?.access_token) {
            return fail(500, { error: 'No access token' });
        }

        cookies.set(ACCESS_TOKEN_COOKIE_NAME, data.session.access_token, {
            path: '/',
            httpOnly: true,
            secure: import.meta.env.VITE_NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });
        return redirect(303, '/');
    }
};