<script lang="ts">
	import Header from "./Header.svelte";
	import ActionButtons from './ActionButtons.svelte';
	import ProjectsTable from './ProjectsTable.svelte';
	import * as Card from "$lib/components/ui/card/index.js";
	import { projectSchema } from '$lib/shared/schema.js';
	import * as Tabs from "$lib/components/ui/tabs/index.js";
	import NewProjectModalV2 from "./NewProjectModalV2.svelte";
	
	export let data;
	let projects = data.projects.map((project: any) => projectSchema.parse(project));
	let newProjectModalOpen = false;

	function handleModalClose() {
		newProjectModalOpen = false;
	}
</script>
  
<div class="relative flex h-screen flex-col sm:gap-4 sm:py-4 sm:pl-14 overflow-hidden">
	<Header />
	<main class="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
		<Tabs.Root value="all">
			<div class="flex items-center">
				<Tabs.List>
					<Tabs.Trigger value="all">All</Tabs.Trigger>
					<Tabs.Trigger value="active">Active</Tabs.Trigger>
					<Tabs.Trigger value="draft">Draft</Tabs.Trigger>
					<Tabs.Trigger value="archived" class="hidden sm:flex">Archived</Tabs.Trigger>
				</Tabs.List>
				<ActionButtons bind:newProjectModalOpen />
			</div>

			<Tabs.Content value="all">
				<Card.Root>
					<Card.Header>
						<Card.Title>Projects</Card.Title>
						<Card.Description>Manage your projects and view their status.</Card.Description>
					</Card.Header>
					<Card.Content>
						<ProjectsTable projects={projects} />
					</Card.Content>
					<Card.Footer>
						<div class="text-muted-foreground text-xs">
							Showing <strong>1-10</strong> of <strong>32</strong> products
						</div>
					</Card.Footer>
				</Card.Root>
			</Tabs.Content>
			<Tabs.Content value="active"><p>Active</p></Tabs.Content>
			<Tabs.Content value="draft"><p>Draft</p></Tabs.Content>
			<Tabs.Content value="archived"><p>Archived</p></Tabs.Content>
		</Tabs.Root>
	</main>
	{#if newProjectModalOpen}
		<div class="fixed inset-0 flex h-screen items-center justify-center bg-black bg-opacity-50 z-50">
			<NewProjectModalV2 onClose={handleModalClose} />
		</div>
	{/if}
</div>