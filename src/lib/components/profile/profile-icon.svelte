<script lang="ts">
  import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import { House, Settings, HelpCircle, LogOut } from "lucide-svelte";
  export let name: string;
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger asChild let:builder>
    <Button
      builders={[builder]}
      variant="outline"
      size="icon"
      class="overflow-hidden rounded-full border-2 border-primary/80 p-0 hover:border-primary/90 transition-all"
    >
      <img
        src="/stream_logo_icon.jpeg"
        alt="Avatar"
        class="h-8 w-8 rounded-full object-cover"
      />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content
    align="end"
    class="bg-card text-card-foreground shadow-md rounded-md p-2 w-48"
  >
    <!-- Profile Name -->
    <DropdownMenu.Label
      class="px-3 py-1.5 text-sm font-medium text-primary-foreground"
    >
      {name}
    </DropdownMenu.Label>
    <DropdownMenu.Separator class="my-1 border-border" />

    <!-- Navigation Items -->
    <DropdownMenu.Item>
      <a
        href="/"
        class="flex-1 text-muted-foreground hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-all"
      >
        <House class="h-4 w-4" /> Home
      </a>
    </DropdownMenu.Item>

    <DropdownMenu.Item>
      <a
        href="/settings"
        class="flex-1 text-muted-foreground hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-all"
      >
        <Settings class="h-4 w-4" /> Settings
      </a>
    </DropdownMenu.Item>

    <DropdownMenu.Item>
      <a
        href="/support"
        class="flex-1 text-muted-foreground hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-all"
      >
        <HelpCircle class="h-4 w-4" /> Support
      </a>
    </DropdownMenu.Item>

    <DropdownMenu.Separator class="my-1 border-border" />

    <!-- Logout -->
    <DropdownMenu.Item>
      <form
        action="/auth/logout"
        class="flex items-center gap-3 px-3 py-2 rounded-md"
      >
        <button type="submit" class="flex items-center gap-3 text-sm">
          <LogOut class="h-4 w-4" />
          Logout
        </button>
      </form>
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>

<style>
  /* Add a subtle hover effect for the avatar */
  img:hover {
    transform: scale(1.05);
    transition: transform 0.2s ease-in-out;
  }
</style>
