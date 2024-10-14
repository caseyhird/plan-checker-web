import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL; // Replace with your Supabase URL
const supabaseKey = import.meta.env.VITE_SUPABASE_API_KEY; // Replace with your Supabase API key
const supabase = createClient(supabaseUrl, supabaseKey);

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

        // Return the file path or URL
        return data.path; // or supabase.storage.from('plan-checker-files').getPublicUrl(filename).data.publicUrl if you need the URL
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

export const deleteFile = async (filename: string, userId: string): Promise<void> => {
    const { error } = await supabase.storage.from('plan-checker-files').remove([`${userId}/${filename}`]);
    
    if (error) {
        console.error('Error deleting file:', error);
        throw new Error('File deletion failed');
    }
};
