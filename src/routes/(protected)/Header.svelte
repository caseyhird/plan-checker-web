<script lang="ts">
	import Search from "lucide-svelte/icons/search";
	import { Input } from "$lib/components/ui/input/index.js";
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
		<Search
			class="text-muted-foreground absolute left-2.5 top-2.5 h-4 w-4"
		/>
		<Input
			type="search"
			placeholder="Search..."
			class="bg-background w-full rounded-lg pl-8 md:w-[200px] lg:w-[336px]"
		/>
	</div>
	<ProfileIcon {name} />
</header>
