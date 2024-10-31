import { supabase } from "$lib/auth/supabase.server.js";
import { redirect, type Cookies, fail, type RequestEvent } from "@sveltejs/kit";
import { ACCESS_TOKEN_COOKIE_NAME } from '$lib/auth/utils.js';


async function devLogin(email: string, password: string, cookies: Cookies) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (error) {
        // Go to login page
        return redirect(302, '/auth/login');
    }

    cookies.set('access_token', data.session?.access_token, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    // Logged in, redirect to home
    return redirect(303, '/');
}

export const actions = {
    login: async ({ request, cookies }: RequestEvent) => {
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
            maxAge: 60 * 60, // 1 hour
        });
        return redirect(303, '/');
    },
    devLogin1: async ({ cookies }: { cookies: Cookies }) => {
        return devLogin(import.meta.env.VITE_DEV_LOGIN_EMAIL, import.meta.env.VITE_DEV_LOGIN_PASSWORD, cookies);
    },
    devLogin2: async ({ cookies }: { cookies: Cookies }) => {
        return devLogin(import.meta.env.VITE_DEV_LOGIN_EMAIL_2, import.meta.env.VITE_DEV_LOGIN_PASSWORD_2, cookies);
    },
}
