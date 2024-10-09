const inMemoryFileStorage: { [key: string]: Buffer } = {};

export const saveTempFiles = async (files: File[]): Promise<string[]> => {

    const savedFiles = await Promise.all(files.map(async (file) => {
        const buffer = await file.arrayBuffer();
        const filename = crypto.randomUUID();
        inMemoryFileStorage[filename] = Buffer.from(buffer);
        return filename;
    }));

    return savedFiles;
};

export const getTempFile = (filename: string): Buffer | undefined => {
    return inMemoryFileStorage[filename];
};

export const deleteTempFile = (filename: string): void => {
    delete inMemoryFileStorage[filename];
};