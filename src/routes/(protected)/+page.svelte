<script lang="ts">
	import ActionButtons from "./ActionButtons.svelte";
	import ProjectsTable from "./ProjectsTable.svelte";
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
	<div class="flex-1 overflow-hidden p-4">
		<Tabs.Root value="All Projects" class="h-full flex flex-col">
			<div class="flex items-center justify-between max-w-full mb-4">
				<Tabs.List
					class="bg-muted text-muted-foreground rounded-lg shadow-md p-1 flex gap-1"
				>
					{#each tabs as tab}
						<Tabs.Trigger
							value={tab.label}
							class="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground
								data-[state=inactive]:bg-muted data-[state=inactive]:text-muted-foreground
								transition-all rounded-md px-4 py-2 text-sm font-medium"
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
						class="h-full overflow-auto border border-border rounded-lg bg-card p-4 shadow-sm"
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
					<div class="text-muted-foreground text-xs mt-4 text-center">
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

<style>
	/* Overall container styles */
	.flex-1 {
		background: linear-gradient(
			to bottom,
			hsl(var(--background)),
			hsl(var(--muted))
		);
		border-radius: var(--radius);
	}

	/* Tab styling */
	[data-state="active"] {
		font-weight: 600;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	}

	/* Table container */
	.border {
		border: 1px solid hsl(var(--border));
	}

	/* Text alignment and spacing */
	.text-muted-foreground {
		color: hsl(var(--muted-foreground));
	}

	/* Button transitions in ActionButtons */
	.action-buttons button {
		transition: all 0.2s ease-in-out;
	}
</style>
