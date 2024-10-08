import { getTempFile } from '$lib/server/temp_files.js';
import { error } from '@sveltejs/kit';

export async function GET({ params }) {
    const { filename } = params;
    const file = getTempFile(filename);

    if (!file) {
        throw error(404, 'File not found' );
    }

    return new Response(file, {
        headers: {
            'Content-Type': `image/${filename.split('.').pop()}`,
        },
    });
}
