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
      class="overflow-hidden rounded-full border-1 border-black"
    >
      <img
        src={"/stream_logo_icon.jpeg"}
        width={36}
        height={36}
        alt="Avatar"
        class="overflow-hidden rounded-full"
      />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="end">
    <DropdownMenu.Label>{name}</DropdownMenu.Label>
    <DropdownMenu.Separator />

    <!-- Home -->
    <DropdownMenu.Item style="margin: 0px; padding: 0px; border: 0px;">
      <a
        href="/"
        style="padding: 5px;"
        class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5 w-full"
      >
        <svelte:component this={House} class="h-5 w-5" /> Home
      </a>
    </DropdownMenu.Item>

    <!-- Settings -->
    <DropdownMenu.Item style="margin: 0px; padding: 0px; border: 0px;">
      <a
        href="/settings"
        style="padding: 5px;"
        class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5 w-full"
      >
        <svelte:component this={Settings} class="h-5 w-5" /> Settings
      </a>
    </DropdownMenu.Item>

    <!-- Support -->
    <DropdownMenu.Item style="margin: 0px; padding: 0px; border: 0px;">
      <a
        href="/support"
        style="padding: 5px;"
        class="text-muted-foreground hover:text-foreground flex items-center gap-4 px-2.5 w-full"
      >
        <svelte:component this={HelpCircle} class="h-5 w-5" /> Support
      </a>
    </DropdownMenu.Item>

    <DropdownMenu.Separator />

    <!-- Logout -->
    <DropdownMenu.Item style="margin: 0px; padding: 0px; border: 0px;">
      <form
        action="/auth/logout"
        style="padding: 5px;"
        class="flex items-center gap-4 px-2.5"
      >
        <button
          type="submit"
          class="flex items-center gap-4 text-muted-foreground hover:text-foreground"
        >
          <svelte:component this={LogOut} class="h-5 w-5" />
          Logout
        </button>
      </form>
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
