<script lang="ts">
	import Header from './Header.svelte';

	export let data;
</script>

<div class="app">
	<Header profile={data.profile}/>
	<main>
		<slot></slot>
	</main>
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
		max-width: 80%;
		margin: 0 auto;
		box-sizing: border-box;
	}
</style>
