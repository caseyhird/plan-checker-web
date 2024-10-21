<script lang="ts">
	import Header from "./Header.svelte";
	import ActionButtons from './ActionButtons.svelte';
	import ProjectsTable from './ProjectsTable.svelte';
	import * as Card from "$lib/components/ui/card/index.js";
	import * as Tabs from "$lib/components/ui/tabs/index.js";
	import Modal from "./Modal.svelte";
    import NewProjectForm from "./NewProjectForm.svelte";
	import SubmitAssignmentForm from "./SubmitAssignmentForm.svelte";
	
	export let data;
	let newProjectModalOpen = false;

	let submitAssignmentModalOpen = false;

	const numProjects = data.projects.length;

	const cardTitle = data.profile.firstName === "John" ? "Manage Assignments" : "Submit Assignments";
</script>

<div class="flex flex-col h-full">
	<Header profile={data.profile} />
	<div class="flex-1 overflow-hidden p-4">
		<Tabs.Root value="all" class="h-full flex flex-col">
			<div class="flex items-center justify-between max-w-full mb-4">
				<Tabs.List>
					<Tabs.Trigger value="all">All</Tabs.Trigger>
					<Tabs.Trigger value="active">Active</Tabs.Trigger>
					<Tabs.Trigger value="draft">Draft</Tabs.Trigger>
					<Tabs.Trigger value="archived" class="hidden sm:flex">Archived</Tabs.Trigger>
				</Tabs.List>
				<ActionButtons bind:newProjectModalOpen />
			</div>

			<Tabs.Content value="all" class="flex-1 overflow-hidden">
				<Card.Root class="h-full flex flex-col">
					<Card.Header>
						<Card.Title>{cardTitle}</Card.Title>
					</Card.Header>
					<Card.Content class="flex-1 overflow-hidden">
						<div class="h-full overflow-auto">
							<ProjectsTable projects={data.projects} onSubmitAssignment={() => submitAssignmentModalOpen = true} />
						</div>
					</Card.Content>
					<Card.Footer>
						<div class="text-muted-foreground text-xs">
							Showing <strong>1-{numProjects}</strong> of <strong>{numProjects}</strong> assignments
						</div>
					</Card.Footer>
				</Card.Root>
			</Tabs.Content>
			<Tabs.Content value="active"><p>Active</p></Tabs.Content>
			<Tabs.Content value="draft"><p>Draft</p></Tabs.Content>
			<Tabs.Content value="archived"><p>Archived</p></Tabs.Content>
		</Tabs.Root>
	</div>

	<Modal open={newProjectModalOpen} onClose={() => newProjectModalOpen = false}>
		<NewProjectForm data={data.newProjectForm} onSubmit={() => newProjectModalOpen = false} />
	</Modal>

	<Modal open={submitAssignmentModalOpen} onClose={() => submitAssignmentModalOpen = false}>
		<SubmitAssignmentForm data={data.newProjectForm} onSubmit={() => submitAssignmentModalOpen = false} />
	</Modal>
</div>