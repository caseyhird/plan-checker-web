<script lang="ts">
	import PanelLeft from "lucide-svelte/icons/panel-left";
	import Search from "lucide-svelte/icons/search";
	import * as Sheet from "$lib/components/ui/sheet/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
	import { Button } from "$lib/components/ui/button/index.js";
	import House from "lucide-svelte/icons/house";
	import UsersRound from "lucide-svelte/icons/users-round";
	import Settings from "lucide-svelte/icons/settings";
	import { type ProfileType } from "$lib/ent/profiles/schema.js";
	import HelpCircle from "lucide-svelte/icons/circle-help";	
	import LogOut from "lucide-svelte/icons/log-out";
	
	export let profile: ProfileType;	

	const name = profile.firstName + " " + profile.lastName;
	const menuItems = [
	  { href: "##", icon: House, label: "Dashboard" },
	  { href: "##", icon: UsersRound, label: "Account" },
	  { href: "/settings", icon: Settings, label: "Settings" }
	];
</script>

<header class="bg-background sticky top-0 z-30 flex h-14 items-center gap-4 border-b p-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
	<Sheet.Root>
	  <Sheet.Trigger asChild let:builder>
		<Button builders={[builder]} size="icon" variant="outline" class="sm:hidden">
		  <PanelLeft class="h-5 w-5" />
		  <span class="sr-only">Toggle Menu</span>
		</Button>
	  </Sheet.Trigger>
	  <Sheet.Content side="left" class="sm:max-w-xs">
		<nav class="grid gap-6 text-lg font-medium">
		  {#each menuItems as { href, icon, label }}
			<a href={href} class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5">
			  <svelte:component this={icon} class="h-5 w-5" /> {label}
			</a>
		  {/each}
		</nav>
	  </Sheet.Content>
	</Sheet.Root>
	<div class="relative ml-auto flex-1 md:grow-0">
	  <Search class="text-muted-foreground absolute left-2.5 top-2.5 h-4 w-4" />
	  <Input type="search" placeholder="Search..." class="bg-background w-full rounded-lg pl-8 md:w-[200px] lg:w-[336px]" />
	</div>
	<DropdownMenu.Root>
	  <DropdownMenu.Trigger asChild let:builder>
		<Button builders={[builder]} variant="outline" size="icon" class="overflow-hidden rounded-full">
		  <img src={"/logo.jpeg"} width={36} height={36} alt="Avatar" class="overflow-hidden rounded-full" />
		</Button>
	  </DropdownMenu.Trigger>
	  <DropdownMenu.Content align="end">
		<DropdownMenu.Label>{name}</DropdownMenu.Label>
		<DropdownMenu.Separator />
		<DropdownMenu.Item>
			<a href="/" class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5">
				<svelte:component this={House} class="h-5 w-5" /> Home
			</a>
		</DropdownMenu.Item>
		<DropdownMenu.Item>
			<a href="/settings" class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5">
				<svelte:component this={Settings} class="h-5 w-5" /> Settings
			</a>
		</DropdownMenu.Item>
		<DropdownMenu.Item>
			<a href="/support" class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5">
				<svelte:component this={HelpCircle} class="h-5 w-5" /> Support	
			</a>
		</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item>
			<form action="/auth/logout" class="flex items-center gap-4 px-2.5">
				<button type="submit" class="flex items-center gap-4 text-muted-foreground hover:text-foreground">
					<svelte:component this={LogOut} class="h-5 w-5" />
					Logout
				</button>
			</form>
		</DropdownMenu.Item>
	  </DropdownMenu.Content>
	</DropdownMenu.Root>
  </header>
