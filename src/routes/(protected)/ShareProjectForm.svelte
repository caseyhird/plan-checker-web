<script lang="ts">
    import Modal from "./Modal.svelte";
    import { type ProjectType } from "$lib/ent/projects/schema.js";
    import * as Select from "$lib/components/ui/select/index.js";
    import { Button } from "$lib/components/ui/button/index.js";

    export let project: ProjectType;
    // TODO: shouldn't show collaborators that are already in the project
    export let potentialCollaborators: {id: string, name: string}[] = [];
    export let onShare: (() => void);

	let selectedCollaboratorID: string | null = null;
	let isAddingCollaborator = false;
    
	const addCollaborator = async (projectID: string, collaboratorID: string | null) => {
		console.log('addCollaborator', projectID, collaboratorID);
		if (!collaboratorID) return;
		isAddingCollaborator = true;
		await fetch(`project/${projectID}/share/${collaboratorID}`, {
			method: 'POST',
		});
		isAddingCollaborator = false;
		selectedCollaboratorID = null;
		onShare();
	}
</script>


<div class="flex flex-col gap-4">
    <p>Share project <strong>{project.name}</strong></p>
    <Select.Root portal={null}>
        <Select.Trigger class="w-[180px]">
            <Select.Value placeholder="Select a collaborator" />
        </Select.Trigger>
        <Select.Content>
            <Select.Group>
                {#each potentialCollaborators as collaborator}
                    <Select.Item value={collaborator.id} label={collaborator.name} on:click={() => selectedCollaboratorID = collaborator.id}>
                        {collaborator.name}
                    </Select.Item>
                {/each}
            </Select.Group>
        </Select.Content>
        <Select.Input name="favoriteFruit" />
    </Select.Root>
    <Button type="submit" disabled={isAddingCollaborator} on:click={() => addCollaborator(project.id, selectedCollaboratorID)}>
        {isAddingCollaborator ? 'Sharing...' : 'Share'}
    </Button>
</div>