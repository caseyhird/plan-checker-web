<script lang="ts">
    import { page } from "$app/stores";
    import ProjectForm from "./ProjectForm.svelte";

    // TODO: orm
    type Project = {
        name: string;
        description: string;
        status: string;
        price: number;
        sales: number;
        createdAt: string;
    }
    export let data: { project: Project };
    let project: Project = data.project;
</script>

<div>
    <h1>Current url {$page.url.pathname}</h1>
    <ProjectForm project={project} />
</div>
