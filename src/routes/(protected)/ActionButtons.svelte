<script lang="ts">
  import ListFilter from "lucide-svelte/icons/list-filter";
  import CirclePlus from "lucide-svelte/icons/circle-plus";
  import { Button } from "$lib/components/ui/button/index.js";
  import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";

  export let newProjectModalOpen;
</script>

<div class="ml-auto flex items-center gap-3">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger asChild let:builder>
      <Button
        builders={[builder]}
        variant="outline"
        size="sm"
        class="h-9 gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all rounded-lg"
      >
        <ListFilter class="h-4 w-4" />
        <span class="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Filter
        </span>
      </Button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content
      align="end"
      class="rounded-md shadow-lg bg-card text-card-foreground p-2"
    >
      <DropdownMenu.Label
        class="text-sm font-medium text-muted-foreground mb-1"
      >
        Filter by
      </DropdownMenu.Label>
      <DropdownMenu.Separator class="my-1 border-border" />
      <DropdownMenu.CheckboxItem
        checked
        class="flex items-center gap-2 py-1 px-2 rounded-md text-sm hover:bg-muted"
      >
        Active
      </DropdownMenu.CheckboxItem>
      <DropdownMenu.CheckboxItem
        class="flex items-center gap-2 py-1 px-2 rounded-md text-sm hover:bg-muted"
      >
        Draft
      </DropdownMenu.CheckboxItem>
      <DropdownMenu.CheckboxItem
        class="flex items-center gap-2 py-1 px-2 rounded-md text-sm hover:bg-muted"
      >
        Archived
      </DropdownMenu.CheckboxItem>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
  <Button
    size="sm"
    variant="default"
    class="bg-primary hover:bg-primary/90 text-primary-foreground h-9 px-3 py-2 gap-2 rounded-lg text-sm font-medium transition-all"
    on:click={() => (newProjectModalOpen = true)}
  >
    <CirclePlus class="h-4 w-4" />
    <span class="sr-only sm:not-sr-only sm:whitespace-nowrap">
      New Project
    </span>
  </Button>
</div>

<style>
  /* Dropdown styling */
  .dropdown-menu {
    animation: fadeIn 0.2s ease-in-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
