import { supabase } from "$lib/auth/supabase.server.js";
import { redirect, type Cookies } from "@sveltejs/kit";

export const actions = {
    devLogin: async ({ cookies }: { cookies: Cookies }) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: import.meta.env.VITE_DEV_LOGIN_EMAIL,
            password: import.meta.env.VITE_DEV_LOGIN_PASSWORD,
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
}