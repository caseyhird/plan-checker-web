import { redirect, type Handle } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';
import { isAuthApiError } from '@supabase/supabase-js';

export const handle: Handle = async ({ event, resolve }): Promise<Response> => {
    // Don't check auth if they are logging in or registering
    // TODO: block this if they already have an access token???
    if (event.url.pathname.startsWith('/auth')) {
        return resolve(event);
    }

    const access_token = event.cookies.get('access_token');
    if (!access_token) {
        // Redirect to login
        return redirect(302, '/auth');
    }

    const { data, error } = await supabase.auth.getUser(access_token);
    // Check for expired token
    // TODO: figure out why 400 error is being thrown
    if (
        isAuthApiError(error) &&
        (error.status === 403 && error.code === 'bad_jwt' || error.status === 400)
    ) {
        // Redirect to auth page
        return redirect(302, '/auth');
    }
    // Check for other errors
    if (error) {
        console.error(error);
        return new Response('Unauthorized', { status: 401 });
    }
    event.locals.user = data.user;

    return resolve(event);
}