<script lang="ts">
	import type { PageData } from "./$types.js";
	import ProfileForm from "./profile/+page.svelte";
	import { Separator } from "$lib/components/ui/separator/index.js";
	export let data: PageData;
</script>

<div class="space-y-6">
	<div>
		<h3 class="text-lg font-medium">Profile</h3>
		<p class="text-muted-foreground text-sm">This is how others will see you on the site.</p>
	</div>
	<Separator />
	<!-- use dummy data for now -->
	<ProfileForm data={data.form} />    
</div>