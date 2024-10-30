<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Tabs from "$lib/components/ui/tabs/index.js";
  import CodesDisplayCard from "./CodesDisplayCard.svelte";
  import { type ProjectType } from "$lib/ent/projects/schema.js";
  import { Pencil } from "lucide-svelte";

  import cheeseAnalysis1 from "./analysis_2024-10-17_21-50-24_plans_5214DiamnondHts.json";
  import cheeseAnalysis2 from "./analysis_2024-10-18_08-26-44_plans_5214DiamnondHts.json";
  import cheeseAnalysis3 from "./analysis_2024-10-18_10-02-56_plans_311_2779_37th_Avenue.json";
  import cheeseAnalysis4 from "./analysis_2024-10-18_10-18-55_plans_311_2779_37th_Avenue.json";
  import cheeseAnalysisElectrical from "./analysis_2024-10-18_14-13-45_plans_5214DiamnondHts_san_francisco-ca-electrical.json";
  import cheeseAnalysisGreen from "./analysis_2024-10-18_14-17-44_plans_5214DiamnondHts_san_francisco-ca-green.json";

  export let data;
  let project: ProjectType = data.project as ProjectType;
  let currentIndex = 0;
  let isGalleryOpen = false;

  // CHEESE
  const tabs = [
    {
      name: "Planning",
      analysis:
        project.id === "34df2324-a660-4b3e-82ee-8281afbd48a2"
          ? cheeseAnalysis4
          : cheeseAnalysis2,
      prefix: "SFPC Art 1.2",
    },
    {
      name: "Building",
      analysis: cheeseAnalysis1,
      prefix: "SFBC",
    },
    {
      name: "Green",
      analysis: cheeseAnalysisGreen,
      prefix: "SFGBC",
    },
    {
      name: "Fire",
      analysis: cheeseAnalysis4,
      prefix: "SFFC",
    },
    {
      name: "Electrical",
      analysis: cheeseAnalysisElectrical,
      prefix: "SFEC",
    },
    {
      name: "Mechanical",
      analysis: cheeseAnalysis2,
      prefix: "SFMC",
    },
    {
      name: "Plumbing",
      analysis: cheeseAnalysis3,
      prefix: "SFPC Art 1.2",
    },
  ];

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

  // Parse the analysis into separate arrays for "Not Up to Code" and "Up to Code"
  const cheeseParse = (analysis: string) => {
    // loop through json
    const json = JSON.parse(analysis);
    const notUpToCode = json.filter(
      (item: any) => item.status === "FAIL" || item.status === "WARNING",
    );
    const upToCode = json.filter((item: any) => item.status === "PASS");

    return { notUpToCode, upToCode };
  };

  // const { notUpToCode, upToCode } = cheeseParse(cheeseAnalysis);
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
          Annotate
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
    </div>
  </div>

  <Tabs.Root value="Planning">
    <Tabs.List class="grid w-full grid-cols-7">
      {#each tabs as tab}
        <Tabs.Trigger value={tab.name}>{tab.name}</Tabs.Trigger>
      {/each}
    </Tabs.List>
    {#each tabs as tab}
      <Tabs.Content value={tab.name}>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CodesDisplayCard
            codeResults={cheeseParse(JSON.stringify(tab.analysis)).notUpToCode}
            title="Not Up to Code"
            prefix={tab.prefix}
          />
          <CodesDisplayCard
            codeResults={cheeseParse(JSON.stringify(tab.analysis)).upToCode}
            title="Up to Code"
            prefix={tab.prefix}
          />
        </div>
      </Tabs.Content>
    {/each}
  </Tabs.Root>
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
