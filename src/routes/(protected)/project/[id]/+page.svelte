<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { type ProjectType } from "$lib/db/types.js";
  import { Pencil } from "lucide-svelte";
  import CheckListTable from "./CheckListTable.svelte";
  import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
  import { Download } from "lucide-svelte";
  import type { PageData } from "./$types.d.ts";

  let tableExports: {
    exportToCSV: (data: Array<any>) => void;
    exportToPDF: (data: Array<any>) => void;
  };
  export let data: PageData;
  let project: ProjectType = data.project as ProjectType;
</script>

<div class="container mx-auto p-4">
  <div class="mb-6">
    <h1 class="text-3xl font-bold mb-2">{project.address}</h1>
    <p class="text-xl mb-2">
      <strong>Description:</strong>
      {project.description}
    </p>
    <div class="flex gap-4 text-lg">
      <p>
        <strong>Created:</strong>
        {project.creationTime
          ? new Date(project.creationTime).toLocaleDateString()
          : "N/A"}
      </p>
    </div>
  </div>

  <div class="flex justify-between my-4">
    <div class="flex justify-between">
      <Button
        href={`/project/${project.id}/annotate`}
        variant="ghost"
        class="bg-blue-500 hover:bg-blue-600 hover:text-white text-white rounded"
      >
        Review Plans
        <Pencil class="w-4 h-4 ml-2" />
      </Button>
    </div>

    <!-- Export Buttons -->
    <div class="flex justify-end">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild let:builder>
          <Button variant="outline" builders={[builder]}>
            <Download class="mr-2 h-4 w-4" />
            Export
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item on:click={() => tableExports.exportToCSV([])}>
            Export as CSV
          </DropdownMenu.Item>
          <DropdownMenu.Item on:click={() => tableExports.exportToPDF([])}>
            Export as PDF
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </div>
  </div>
  <!-- Checklist Table -->
  <CheckListTable bind:this={tableExports} {data} />
</div>
