<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { type ProjectType } from "$lib/ent/projects/schema.js";
  import { Pencil } from "lucide-svelte";
  import CheckListTable from "./CheckListTable.svelte";
  import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
  import { Download } from "lucide-svelte";
  let tableExports: {
        exportToCSV: (data: Array<any>) => void;
        exportToPDF: (data: Array<any>) => void;
    };
  export let data: { project: ProjectType };
  let project: ProjectType = data.project as ProjectType;
  let currentIndex = 0;
  let isGalleryOpen = false;

  let fileURLs: string[] = project.fileUrls ?? [];
  const isPDF = fileURLs.every((url) => url.endsWith(".pdf"));
  // CHEESE
  if (isPDF) {
    fileURLs = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(
      (i) => `/plans_5214DiamnondHts/plans_5214DiamnondHts-0${i + 1}.png`,
    );
  }

  const openGallery = (index: number) => {
    currentIndex = index;
    isGalleryOpen = true;
  };

  const closeGallery = () => {
    isGalleryOpen = false;
  };

  const nextImage = () => {
    if (currentIndex < fileURLs.length - 1) currentIndex++;
  };

  const prevImage = () => {
    if (currentIndex > 0) currentIndex--;
  };

</script>

<div class="container mx-auto p-4">
  <!-- Main Image Gallery -->
  <div class="relative mb-6">
    <div class="grid grid-cols-4 gap-2">
      {#each fileURLs.slice(0, 4) as file, index}
        <button
          class="aspect-w-16 aspect-h-9 w-full h-full p-0 border-0"
          on:click={() => openGallery(index)}
          on:keydown={(e) => e.key === "Enter" && openGallery(index)}
        >
          <img
            src={file}
            alt={`Project image ${index + 1}`}
            class="object-cover w-full h-full"
          />
        </button>
      {/each}
    </div>

    {#if fileURLs.length > 4}
      <div class="flex justify-between mt-4">
        <Button on:click={() => openGallery(0)}>
          See all {fileURLs.length} photos
        </Button>
        <Button
          href={`/project/${project.id}/annotate`}
          variant="ghost"
          class="bg-blue-500 hover:bg-blue-600 hover:text-white text-white rounded"
        >
          Review
          <Pencil class="w-4 h-4 ml-2" />
        </Button>
      </div>
    {/if}
  </div>

  <!-- Project Information -->
  <div class="mb-6">
    <h1 class="text-3xl font-bold mb-2">{project.name}</h1>
    <p class="text-xl mb-2">{project.description}</p>
    <div class="flex gap-4 text-lg">
      <p>
        <strong>Created:</strong>
        {project.creationTime
          ? new Date(project.creationTime).toLocaleDateString()
          : "N/A"}
      </p>
      <p>
        <strong>Zoning Districts:</strong>
        {project.zoningDistricts?.join(", ")}
      </p>
      <p>
        <strong>Height Bulk Districts:</strong>
        {project.heightBulkDistricts?.join(", ")}
      </p>
      <p>
        <strong>Special Use Districts:</strong>
        {project.specialUseDistricts?.join(", ")}
      </p>
    </div>
  </div>

  <!-- Export Buttons -->
  <div class="flex justify-end mb-4">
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
  <!-- Checklist Table -->
  <CheckListTable bind:this={tableExports} projectAnalysis={project.analysis}/>
</div>

<!-- Expanded Gallery Modal -->
{#if isGalleryOpen}
  <div
    class="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center"
  >
    <div class="relative w-full h-full">
      <img
        src={fileURLs[currentIndex]}
        alt={`Full size image ${currentIndex + 1}`}
        class="object-contain w-full h-full"
      />
      <Button class="absolute top-4 right-4" on:click={closeGallery}
        >Close</Button
      >
      <Button
        class="absolute top-1/2 left-4 transform -translate-y-1/2"
        on:click={prevImage}
        disabled={currentIndex === 0}>Previous</Button
      >
      <Button
        class="absolute top-1/2 right-4 transform -translate-y-1/2"
        on:click={nextImage}
        disabled={currentIndex === fileURLs.length - 1}>Next</Button
      >
      <p
        class="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white"
      >
        {currentIndex + 1} / {fileURLs.length}
      </p>
    </div>
  </div>
{/if}

<style>
  /* Add any additional styles here */
</style>
