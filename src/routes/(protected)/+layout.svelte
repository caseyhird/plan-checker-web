<script lang="ts">
	import Header from "./Header.svelte";

	export let data;
</script>

<div class="app">
	<Header profile={data.profile} />
	<main class="main-container">
		<slot></slot>
	</main>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		background: linear-gradient(
			to bottom,
			hsl(var(--background)),
			hsl(var(--muted))
		);
		color: hsl(var(--foreground));
		font-family: "Inter", sans-serif;
	}

	.main-container {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 1.5rem;
		width: 100%;
		max-width: 90%; /* Adjusted for more room on wide screens */
		margin: 0 auto;
		box-sizing: border-box;
		border-radius: var(--radius); /* Rounded corners for a modern look */
		background-color: hsl(
			var(--card)
		); /* Add a subtle background card effect */
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow for depth */
	}
</style>
