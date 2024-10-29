import { supabase } from '$lib/auth/supabase.server.js';

export const saveFiles = async (files: File[], userId: string): Promise<string[]> => {
    const savedFiles = await Promise.all(files.map(async (file) => {
        const buffer = await file.arrayBuffer();
        const filename = `${userId}/${crypto.randomUUID()}-${file.name}`; // Use userId to create unique paths

        // Upload file to Supabase storage
        const { data, error } = await supabase.storage.from('plan-checker-files').upload(filename, buffer, {
            contentType: file.type,
            upsert: true // Optionally set this to true to overwrite existing files
        });
        
        if (error) {
            console.error('Error uploading file:', error);
            throw new Error('File upload failed');
        }

        // Return the file path 
        return supabase.storage.from('plan-checker-files').getPublicUrl(filename).data.publicUrl 
    }));

    return savedFiles;
};

export const getFile = async (filename: string): Promise<Buffer | undefined> => {
    // This function can be modified to download a file if needed
    const { data, error } = await supabase.storage.from('plan-checker-files').download(filename);
    
    if (error) {
        console.error('Error downloading file:', error);
        return undefined;
    }

    return Buffer.from(await data.arrayBuffer());
};

export const replaceFile = async (filename: string, newFile: File): Promise<void> => {
    const { error } = await supabase
        .storage
        .from('plan-checker-files')
        .update(filename, newFile, {
            cacheControl: '3600',
            upsert: true
    })

    if (error) {
        console.error('Error replacing file:', error);
        throw new Error('File save failed');
    }
};

export const deleteFile = async (filename: string): Promise<void> => {
    const { error } = await supabase.storage.from('plan-checker-files').remove([`${filename}`]);
    
    if (error) {
        console.error('Error deleting file:', error);
        throw new Error('File deletion failed');
    }
};
