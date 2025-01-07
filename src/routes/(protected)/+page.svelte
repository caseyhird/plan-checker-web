<script lang="ts">
	import ActionButtons from "./ActionButtons.svelte";
	import ProjectsTable from "./ProjectsTable.svelte";
	import * as Card from "$lib/components/ui/card/index.js";
	import * as Tabs from "$lib/components/ui/tabs/index.js";
	import Modal from "$lib/components/Modal.svelte";
	import NewProjectForm from "./NewProjectForm.svelte";
	import ShareProjectForm from "./ShareProjectForm.svelte";
	import type { ProjectType } from "$lib/db/types.js";

	export let data;
	let newProjectModalOpen = false;
	let sharedProject: ProjectType | null = null;

	const tabs = [
		{
			label: "All Projects",
			projects: data.ownerProjects.concat(data.collaboratorProjects),
		},
		{
			label: "My Projects",
			projects: data.ownerProjects,
		},
		{
			label: "Shared with me",
			projects: data.collaboratorProjects,
		},
	];
</script>

<div class="flex flex-col h-full">
	<!-- <Header profile={data.profile} /> -->
	<div class="flex-1 overflow-hidden p-4">
		<Tabs.Root value="All Projects" class="h-full flex flex-col">
			<div class="flex items-center justify-between max-w-full mb-4">
				<Tabs.List
					class="bg-white dark:bg-slate-900 rounded-lg shadow p-1 flex gap-1"
				>
					{#each tabs as tab}
						<Tabs.Trigger
							value={tab.label}
							class="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground
						   hover:bg-primary/20 transition-colors rounded-md px-3 py-1 text-sm"
						>
							{tab.label}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>
				<ActionButtons bind:newProjectModalOpen />
			</div>
			{#each tabs as tab}
				<Tabs.Content value={tab.label} class="flex-1 overflow-hidden">
					<div
						class="h-full overflow-auto border-8 border-white rounded-lg"
					>
						<ProjectsTable
							currentProfileId={data.profile.id}
							projects={tab.projects}
							onShareProject={(id) =>
								(sharedProject =
									tab.projects.find(
										(project) => project.project.id === id,
									)?.project ?? null)}
						/>
					</div>
					<div class="text-muted-foreground text-xs mt-4">
						Showing <strong
							>{tab.projects.length > 0 ? "1" : "0"}-{tab.projects
								.length}</strong
						>
						of <strong>{tab.projects.length}</strong> projects
					</div>
				</Tabs.Content>
			{/each}
		</Tabs.Root>
	</div>

	<Modal
		open={newProjectModalOpen}
		onClose={() => (newProjectModalOpen = false)}
	>
		<NewProjectForm
			data={data.newProjectForm}
			onSubmit={() => (newProjectModalOpen = false)}
		/>
	</Modal>
	{#if sharedProject}
		<Modal
			open={sharedProject !== null}
			onClose={() => (sharedProject = null)}
		>
			<ShareProjectForm
				project={sharedProject}
				potentialCollaborators={data.potentialCollaborators}
				onShare={() => (sharedProject = null)}
			/>
		</Modal>
	{/if}
</div>
