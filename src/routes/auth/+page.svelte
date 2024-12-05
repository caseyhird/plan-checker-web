<script lang="ts">
	import LoginForm from "./LoginForm.svelte";
	import { Button } from "$lib/components/ui/button/index.js";

	const isDev = import.meta.env.VITE_MODE === "development";
</script>

<div
	class="container relative hidden h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0"
>
	<Button
		href="/auth/register"
		variant="ghost"
		class="bg-primary-foreground text-primary absolute right-4 top-4 md:right-8 md:top-8"
	>
		Sign Up
	</Button>
	<div
		class="bg-muted relative hidden h-full flex-col p-10 text-white lg:flex dark:border-r"
	>
		<div
			class="absolute inset-0 bg-cover"
			style="
				background-image:
					url(/login_image_3.jpg);"
		>
		</div>
		<!-- favs: 3, 6, 7 -->
		<div
			class="relative z-20 w-full flex justify-center text-lg font-medium"
		>
			<h1 class="text-4xl font-bold">Stream</h1>
		</div>
		<div
			class="relative z-20 w-full flex justify-center text-lg font-medium"
		>
			<p class="text-lg mt-4">
				Simplifying code compliance, one plan at a time.
			</p>
		</div>
	</div>
	<div class="lg:p-8">
		<LoginForm />
		{#if isDev}
			<form action="?/devLogin1" method="POST">
				<Button type="submit">Dev login 1</Button>
			</form>
			<form action="?/devLogin2" method="POST">
				<Button type="submit">Dev login 2</Button>
			</form>
		{/if}
	</div>
</div>
