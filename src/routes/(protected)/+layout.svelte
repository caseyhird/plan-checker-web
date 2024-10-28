<script lang="ts">
	import '../../app.css';
	import Header from './Header.svelte';	
	// import Sidebar from './Sidebar.svelte';
	export let data;
</script>

<div class="app">
	<div class="bg-muted/40 flex min-h-screen w-full flex-col">
		<Header profile={data.profile} />
		<!-- <Sidebar /> -->
	<main>
		<slot></slot>
	</main>
	</div>
</div>


<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 1rem;
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		box-sizing: border-box;
	}
</style>
