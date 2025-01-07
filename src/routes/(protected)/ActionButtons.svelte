<script lang="ts">
    import ListFilter from "lucide-svelte/icons/list-filter";
    import CirclePlus from "lucide-svelte/icons/circle-plus";
    import { Button } from "$lib/components/ui/button/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";

    export let newProjectModalOpen;
</script>
  
<div class="ml-auto flex items-center gap-2">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger asChild let:builder>
      <Button builders={[builder]} variant="outline" size="sm" class="h-8 gap-1">
        <ListFilter class="h-3.5 w-3.5" />
        <span class="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Filter
        </span>
      </Button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end">
      <DropdownMenu.Label>Filter by</DropdownMenu.Label>
      <DropdownMenu.Separator />
      <DropdownMenu.CheckboxItem checked>Active</DropdownMenu.CheckboxItem>
      <DropdownMenu.CheckboxItem>Draft</DropdownMenu.CheckboxItem>
      <DropdownMenu.CheckboxItem>Archived</DropdownMenu.CheckboxItem>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
  <Button size="sm" variant="default" class="bg-primary hover:bg-primary/90 text-primary-foreground h-8 gap-1" on:click={() => newProjectModalOpen = true}>
    <CirclePlus class="h-3.5 w-3.5" />
    <span class="sr-only sm:not-sr-only sm:whitespace-nowrap">
      New Project
    </span>
  </Button>
</div>