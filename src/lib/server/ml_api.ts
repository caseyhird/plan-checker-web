// TODO: return type
export async function generateAnalysis(images: File[]) {
    const form = new FormData();
    images.forEach((file) => {
        form.append('files', file, file.name);
    });

    try {
        // Send files to FastAPI service
        const url = import.meta.env.VITE_ML_API_USE_LOCAL === 'true' ? 
            import.meta.env.VITE_LOCAL_ML_API_URL : import.meta.env.VITE_ML_API_URL;
        if (!url) {
            return { error: 'ML API URL not set' };
        }

        const response = await fetch(url, {
            method: 'POST',
            body: form,
        });

        if (!response.ok) {
            throw new Error('Error from FastAPI service');
        }

        const result = await response.json();
        return { "response": result.response };

    } catch (error) {
        return { error: 'Failed to generate analysis' };
    }
}