import { ACCESS_TOKEN_COOKIE_NAME } from '$lib/auth/utils.js';
import { type RequestEvent } from '@sveltejs/kit';
import { supabase } from '$lib/auth/supabase.server.js';
import { error as sveltekitError } from '@sveltejs/kit';

export async function GET({ cookies }: RequestEvent) {
    const { error } = await supabase.auth.signOut();
    if (error) {
        throw sveltekitError(500, 'Failed to logout');
    }

    cookies.delete(ACCESS_TOKEN_COOKIE_NAME, { path: '/' });
    // TODO: redirect 
    return new Response(null, { status: 200 });
}