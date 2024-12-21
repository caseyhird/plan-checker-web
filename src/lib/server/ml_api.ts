export type AnalysisResult = { response: string, error: string | null };

export async function startAnalysisTask(projectId: string): Promise<AnalysisResult> {
    try {
        // Send files to FastAPI service
        const urlBase = import.meta.env.VITE_ML_API_USE_LOCAL === 'true' ? 
            import.meta.env.VITE_LOCAL_ML_API_URL : import.meta.env.VITE_ML_API_URL;
        const url = `${urlBase}/${import.meta.env.VITE_ML_API_ANALYZE_PROJECT_ENDPOINT}`;
        if (!url) {
            return { response: '', error: 'ML API URL not set' };
        }

        // TODO: get actual template id
        const response = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              project_id: projectId,
              template_id: "a6199824-32c2-47b4-a4a7-3650deaadb37" // TODO: select template in UI or based on profile?
            })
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