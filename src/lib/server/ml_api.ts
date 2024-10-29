export type AnalysisResult = { response: string, error: string | null };

export async function generateAnalysis(files: File[]): Promise<AnalysisResult> {
    const form = new FormData();
    files.forEach((file) => {
        form.append('files', file, file.name);
    });

    try {
        // Send files to FastAPI service
        const url = import.meta.env.VITE_ML_API_USE_LOCAL === 'true' ? 
            import.meta.env.VITE_LOCAL_ML_API_URL : import.meta.env.VITE_ML_API_URL;
        if (!url) {
            return { response: '', error: 'ML API URL not set' };
        }

        const response = await fetch(url, {
            method: 'POST',
            body: form,
        });

        if (!response.ok) {
            throw new Error('Error from FastAPI service');
        }

        const result = await response.json();
        return { response: result.response as string, error: null };

    } catch (error) {
        return { response: '', error: 'Failed to generate analysis' };
    }
}