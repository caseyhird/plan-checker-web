import { type Handle } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';

export const handle: Handle = async ({ event, resolve }): Promise<Response> => {
    // Don't check auth if they are logging in or registering
    if (event.url.pathname.startsWith('/auth')) {
        return resolve(event);
    }

    const access_token = event.cookies.get('access_token');
    if (!access_token) {
        return new Response('Unauthorized', { status: 401 });
    }

    const { data, error } = await supabase.auth.getUser(access_token);
    if (error) {
        console.error(error);
        return new Response('Unauthorized', { status: 401 });
    }
    event.locals.user = data.user;

    return resolve(event);
}