import { getTempFile } from '$lib/server/in_mem_file_storage.js';
import { error, type RequestEvent } from '@sveltejs/kit';

export async function GET({ params }: RequestEvent) {
    const { filename } = params;
    const file = getTempFile(filename ?? '');

    if (!file) {
        throw error(404, 'File not found' );
    }
    
    return new Response(file);
}
