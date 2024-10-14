import type { RequestEvent } from '@sveltejs/kit';
import { fail, redirect } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';
import { ACCESS_TOKEN_COOKIE_NAME } from '$lib/auth/utils.js';

export const actions = {
    default: async ({ request, cookies }: RequestEvent) => {
        // TODO: validate form
		const formData = await request.formData();

        const email = formData.get('email');
        const password = formData.get('password');
        if (!email || !password) {
            return fail(400, { error: 'Email and password are required' });
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email as string,
            password: password as string,
        });
        if (error) {
            return fail(400, { error: error.message });
        }

        cookies.set(ACCESS_TOKEN_COOKIE_NAME, data.session?.access_token, {
            path: '/',
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });
        return redirect(303, '/');
    }
};