import { mkdirSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const TEMP_DIR_PATH = resolve('static/temp');

// Ensure the temp directory exists
mkdirSync(TEMP_DIR_PATH, { recursive: true });

export const saveTempFiles = async (files: File[]): Promise<string[]> => {

    const savedFiles = await Promise.all(files.map(async (file) => {
        const buffer = await file.arrayBuffer();
        const filename = crypto.randomUUID();
        await writeFileSync(`${TEMP_DIR_PATH}/${filename}`, Buffer.from(buffer));
        return `temp/${filename}`;
    }));

    return savedFiles;
};
