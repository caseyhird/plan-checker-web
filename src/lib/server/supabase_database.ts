import type { NewProjectType, ProjectType } from '$lib/shared/drizzle_schema.js';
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

// TODO: add user id to project
export const createProject = async (project: NewProjectType): Promise<ProjectType | null> => {
    const { data, error } = await supabase.from('projects').insert(project).select();
    if (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
    // retrieve the created project
    return getProject(data[0].id);
};    

// delete project
export const deleteProject = async (projectid: string): Promise<boolean> => {
    const { error } = await supabase.from('projects').delete().eq('id', projectid);
    if (error) {
        // TODO: handle error
        console.error(error);
        return false;
    }
    return true;
}

// update project analysis
export const updateProjectAnalysis = async (projectid: string, analysis: string): Promise<ProjectType | null> => {
    const { data, error } = await supabase.from('projects').update({ analysis: analysis }).eq('id', projectid).select();
    // Check if any rows were affected
    if (data && data.length > 0) {
        return data[0];
    } else {
        console.error('No project found with the given id');
        return null;
    }
}
