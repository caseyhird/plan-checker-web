// TODO: return type
export async function generateAnalysis(images: File[]) {
    const form = new FormData();
    images.forEach((file) => {
        form.append('files', file, file.name);
    });

    try {
        // Send files to FastAPI service
        // TODO: environment variable
        let url;
        if (import.meta.env.VITE_MODE === 'production') {
            url = import.meta.env.VITE_ML_API_URL;
        } else {
            url = import.meta.env.VITE_DEV_ML_API_URL;
        }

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