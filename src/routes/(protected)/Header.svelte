<script lang="ts">
	import { type ProfileType } from "$lib/db/types.js";
	export let profile: ProfileType;
	import ProfileIcon from "$lib/components/profile/profile-icon.svelte";

	const name = profile.firstName + " " + profile.lastName;
</script>

<header
	class="bg-background sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border p-4 shadow-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6"
>
	<div
		class="flex flex-row items-center justify-center gap-2 text-4xl font-bold tracking-tight hover:text-primary transition-colors"
	>
		<img
			src="/stream_logo_title_removebg.png"
			alt="Stream"
			class="w-40 sm:w-48 object-contain"
		/>
		<img
			src="/stream_logo_icon_removebg.png"
			alt="Stream Icon"
			class="w-10 h-10 object-contain"
		/>
	</div>
	<div class="relative ml-auto flex-1 md:grow-0"></div>
		<ProfileIcon {name} />
</header>

<style>
	header {
		background-color: hsl(
			var(--card)
		); /* Card-like appearance for header */
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Subtle shadow for depth */
	}

	img {
		transition: transform 0.2s ease-in-out;
	}

	img:hover {
		transform: scale(1.05); /* Subtle hover effect for logos */
	}
</style>


<!-- <script lang="ts">
	import { type ProfileType } from "$lib/db/types.js";
	export let profile: ProfileType;
	import ProfileIcon from "$lib/components/profile/profile-icon.svelte";

	const name = profile.firstName + " " + profile.lastName;
</script>

<header
	class="bg-background sticky top-0 z-30 flex h-14 items-center gap-4 border-b p-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6"
>
	<div
		class="flex flex-row items-center justify-center text-4xl font-bold tracking-tight hover:text-primary transition-colors"
	>
		<img
			src="/stream_logo_title_removebg.png"
			alt="Stream"
			width={200}
			height={100}
		/>
		<img
			src="/stream_logo_icon_removebg.png"
			alt="Stream"
			width={80}
			height={40}
		/>
	</div>
	<div class="relative ml-auto flex-1 md:grow-0">
	</div>
	<ProfileIcon {name} />
</header>
 -->