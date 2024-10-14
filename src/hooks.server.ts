import { redirect, type Handle, type RequestEvent } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';


async function devLogin(event: RequestEvent) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: import.meta.env.VITE_DEV_LOGIN_EMAIL,
        password: import.meta.env.VITE_DEV_LOGIN_PASSWORD,
    });
    if (error) {
        // Go to login page
        return redirect(302, '/auth/login');
    }

    event.cookies.set('access_token', data.session?.access_token, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    // Logged in, redirect to home
    return redirect(303, '/');
}

export const handle: Handle = async ({ event, resolve }): Promise<Response> => {
    // Don't check auth if they are logging in or registering
    if (event.url.pathname.startsWith('/auth')) {
        return resolve(event);
    }

    const access_token = event.cookies.get('access_token');
    if (!access_token && import.meta.env.VITE_MODE === 'development') {
        return await devLogin(event);
    }

    if (!access_token) {
        // Redirect to login
        return redirect(302, '/auth/login');
    }

    const { data, error } = await supabase.auth.getUser(access_token);
    if (error) {
        console.error(error);
        return new Response('Unauthorized', { status: 401 });
    }
    event.locals.user = data.user;

    return resolve(event);
}