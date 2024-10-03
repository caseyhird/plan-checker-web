<script lang="ts">
	import Sidebar from "./Sidebar.svelte";
	import Header from "./Header.svelte";
	import ActionButtons from './ActionButtons.svelte';
	import ProductsTable from './ProductsTable.svelte';
	import * as Card from "$lib/components/ui/card/index.js";
	import svelteLogo from "../lib/images/svelte-logo.svg";

	import * as Tabs from "$lib/components/ui/tabs/index.js";
  
	// TODO: Replace with actual data
	let products = [
	  { name: "Laser Lemonade Machine", status: "Draft", price: "$499.99", sales: 25, createdAt: "2023-07-12", image: svelteLogo },
	  { name: "Hypernova Headphones", status: "Active", price: "$129.99", sales: 100, createdAt: "2023-10-18", image: svelteLogo },
	];
  </script>
  
  <div class="bg-muted/40 flex min-h-screen w-full flex-col">
	<Sidebar />
	<div class="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
	  <Header />
	  <main class="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
		<Tabs.Root value="all">
			<div class="flex items-center">
			  <Tabs.List>
				<Tabs.Trigger value="all">All</Tabs.Trigger>
				<Tabs.Trigger value="active">Active</Tabs.Trigger>
				<Tabs.Trigger value="draft">Draft</Tabs.Trigger>
				<Tabs.Trigger value="archived" class="hidden sm:flex">
				  Archived
				</Tabs.Trigger>
			  </Tabs.List>
			  <ActionButtons />
			</div>
			
			<!-- TODO: Replace with actual data -->
			<Tabs.Content value="all">
				<Card.Root >
					<Card.Header>
					  <Card.Title>Projects</Card.Title>
					  <Card.Description>
						Manage your projects and view their status.
					  </Card.Description>
					</Card.Header>
					<Card.Content>
					  <ProductsTable {products} />
					</Card.Content>
					<Card.Footer>
					  <div class="text-muted-foreground text-xs">
						Showing <strong>1-10</strong> of <strong>32</strong> products
					  </div>
					</Card.Footer>
				</Card.Root>
			</Tabs.Content>
			<Tabs.Content value="active">
				<p>Active</p>
			</Tabs.Content>
			<Tabs.Content value="draft">
				<p>Draft</p>
			</Tabs.Content>
			<Tabs.Content value="archived">
			  <p>Archived</p>
			</Tabs.Content>
		</Tabs.Root>
	  </main>
	</div>
  </div>
  