<script lang="ts">
	import Header from "./Header.svelte";
	import ActionButtons from './ActionButtons.svelte';
	import ProjectsTable from './ProjectsTable.svelte';
	import * as Card from "$lib/components/ui/card/index.js";
	import * as Tabs from "$lib/components/ui/tabs/index.js";
	import Modal from "./Modal.svelte";
    import NewProjectForm from "./NewProjectForm.svelte";
	
	export let data;
	let newProjectModalOpen = false;

	const numProjects = data.projects.length;
</script>
  
<div class="relative flex h-screen flex-col overflow-hidden">
	<Header />
	<main class="grid flex-1 items-start gap-4 pt-4 sm:px-6 sm:py-0 md:gap-8">
		<Tabs.Root value="all">
			<div class="flex items-center justify-between max-w-full">
				<Tabs.List>
					<Tabs.Trigger value="all">All</Tabs.Trigger>
					<Tabs.Trigger value="active">Active</Tabs.Trigger>
					<Tabs.Trigger value="draft">Draft</Tabs.Trigger>
					<Tabs.Trigger value="archived" class="hidden sm:flex">Archived</Tabs.Trigger>
				</Tabs.List>
				<ActionButtons bind:newProjectModalOpen />
			</div>

			<Tabs.Content value="all" class="max-w-full p-0">
				<Card.Root>
					<Card.Header>
						<Card.Title>Projects</Card.Title>
						<Card.Description>Manage your projects and view their status.</Card.Description>
					</Card.Header>
					<Card.Content>
						<div class="responsive-table overflow-x-auto max-w-full">
							<ProjectsTable projects={data.projects} />
						</div>
					</Card.Content>
					<Card.Footer>
						<div class="text-muted-foreground text-xs">
							Showing <strong>1-{numProjects}</strong> of <strong>{numProjects}</strong> projects
						</div>
					</Card.Footer>
				</Card.Root>
			</Tabs.Content>
			<Tabs.Content value="active"><p>Active</p></Tabs.Content>
			<Tabs.Content value="draft"><p>Draft</p></Tabs.Content>
			<Tabs.Content value="archived"><p>Archived</p></Tabs.Content>
		</Tabs.Root>

		<Modal open={newProjectModalOpen} onClose={() => newProjectModalOpen = false}>
			<NewProjectForm data={data.newProjectForm} onSubmit={() => newProjectModalOpen = false} />
		</Modal>
	</main>
</div>