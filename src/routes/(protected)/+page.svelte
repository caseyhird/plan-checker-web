<script lang="ts">
	import ActionButtons from './ActionButtons.svelte';
	import ProjectsTable from './ProjectsTable.svelte';
	import * as Card from "$lib/components/ui/card/index.js";
	import * as Tabs from "$lib/components/ui/tabs/index.js";
	import Modal from './Modal.svelte';
	import NewProjectForm from './NewProjectForm.svelte';
	import * as Select from "$lib/components/ui/select/index.js";
	import { Button } from "$lib/components/ui/button/index.js";
	import ShareProjectForm from './ShareProjectForm.svelte';

	
	export let data;
	let newProjectModalOpen = false;
	let shareProjectID: string | null = null;
	
	const tabs = [
		{
			label: 'All Projects',
			projects: data.ownerProjects.concat(data.collaboratorProjects),
		},
		{
			label: 'My Projects',
			projects: data.ownerProjects,
		},
		{
			label: 'Shared with me',
			projects: data.collaboratorProjects,
		},
	];
</script>

<div class="flex flex-col h-full">
	<!-- <Header profile={data.profile} /> -->
	<div class="flex-1 overflow-hidden p-4">
		<Tabs.Root value="All Projects" class="h-full flex flex-col">
			<div class="flex items-center justify-between max-w-full mb-4">
				<Tabs.List>
					{#each tabs as tab}
						<Tabs.Trigger value={tab.label}>{tab.label}</Tabs.Trigger>
					{/each}
				</Tabs.List>
				<ActionButtons bind:newProjectModalOpen />
			</div>
			{#each tabs as tab}
				<Tabs.Content value={tab.label} class="flex-1 overflow-hidden">
				<Card.Root class="h-full flex flex-col">
					<Card.Header>
						<Card.Title>Projects</Card.Title>
						<Card.Description>Manage your projects and view their status.</Card.Description>
					</Card.Header>
					<Card.Content class="flex-1 overflow-hidden">
						<div class="h-full overflow-auto">
							<ProjectsTable currentProfileId={data.profile.id} projects={tab.projects} onShareProject={(id) => shareProjectID = id} />
						</div>
						</Card.Content>
						<Card.Footer>
							<div class="text-muted-foreground text-xs">
								Showing <strong>{tab.projects.length > 0 ? '1' : '0'}-{tab.projects.length}</strong> of <strong>{tab.projects.length}</strong> projects
							</div>
						</Card.Footer>
					</Card.Root>
				</Tabs.Content>
			{/each}
		</Tabs.Root>
	</div>

	<Modal open={newProjectModalOpen} onClose={() => newProjectModalOpen = false}>
		<NewProjectForm data={data.newProjectForm} onSubmit={() => newProjectModalOpen = false} />
	</Modal>
	<Modal open={shareProjectID !== null} onClose={() => shareProjectID = null}>
		<ShareProjectForm
			data={data}
			project={data.ownerProjects.find(project => project.project.id === shareProjectID)?.project}
			potentialCollaborators={data.potentialCollaborators}
			onShare={() => shareProjectID = null}
		/>
	</Modal>
</div>
