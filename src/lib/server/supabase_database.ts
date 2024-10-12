import type { ProjectType } from '$lib/shared/drizzle_schema.js';
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_API_KEY);

export const getProjects = async (): Promise<ProjectType[]> => {
    // TODO: get user id
    const { data, error } = await supabase.from('projects').select('*');
    if (error) {
        // TODO: handle error
        console.error(error);
        return [];
    }
    return data;
};

export const getProject = async (id: string): Promise<ProjectType | null> => {
    const { data, error } = await supabase.from('projects').select('*').eq('id', id);
    if (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }

    if (data.length === 0) {
        return null;
    }

    return data[0];
};
