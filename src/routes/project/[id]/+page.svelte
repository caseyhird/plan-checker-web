<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
  import * as Accordion from "$lib/components/ui/accordion/index.js";
  import { type ProjectType } from '$lib/ent/projects/schema.js';
  import cheeseAnalysis1 from './analysis_2024-10-17_21-50-24_plans_5214DiamnondHts.json';
  import cheeseAnalysis2 from './analysis_2024-10-18_08-26-44_plans_5214DiamnondHts.json';
  import cheeseAnalysis3 from './analysis_2024-10-18_10-02-56_plans_311_2779_37th_Avenue.json';
  import cheeseAnalysis4 from './analysis_2024-10-18_10-18-55_plans_311_2779_37th_Avenue.json';


  export let data;
  let project: ProjectType = data.project as ProjectType;
  let currentIndex = 0;
  let isGalleryOpen = false;


  // CHEESE
  let cheeseAnalysis: string = "";
  if (project.id === "b6027a4c-5a90-4246-a27c-2521959c8b80"){
    cheeseAnalysis = JSON.stringify(cheeseAnalysis2);
  } else if (project.id === "deb11d4e-208f-49aa-80b6-2d30fa2b33bd") {
    cheeseAnalysis = JSON.stringify(cheeseAnalysis3);
    // cheeseAnalysis = JSON.stringify(cheeseAnalysis4);
  } else {
    cheeseAnalysis = JSON.stringify(cheeseAnalysis1);
  }



  const images = project.imageUrls ?? [];

  const openGallery = (index: number) => {
    currentIndex = index;
    isGalleryOpen = true;
  };

  const closeGallery = () => {
    isGalleryOpen = false;
  };
 
  const nextImage = () => {
    if (currentIndex < images.length - 1) currentIndex++;
  };
 
  const prevImage = () => {
    if (currentIndex > 0) currentIndex--;
  };
 
  // Parse the analysis into separate arrays for "Not Up to Code" and "Up to Code"
  const cheeseParse = (analysis: string) => {
    // loop through json
    const json = JSON.parse(analysis);
    const notUpToCode = json.filter((item: any) => item.status === 'FAIL' || item.status === 'WARNING');
    const upToCode = json.filter((item: any) => item.status === 'PASS');
    
    return { notUpToCode, upToCode };
  };
 
  const { notUpToCode, upToCode } = cheeseParse(cheeseAnalysis);
 </script>
 
 <div class="container mx-auto p-4">
   <!-- Main Image Gallery -->
   <div class="relative mb-6">
     <div class="grid grid-cols-4 gap-2">
       {#each images.slice(0, 4) as image, index}
         <button
           class="aspect-w-16 aspect-h-9 w-full h-full p-0 border-0"
           on:click={() => openGallery(index)}
           on:keydown={(e) => e.key === 'Enter' && openGallery(index)}
         >
           <img src={image} alt={`Project image ${index + 1}`} class="object-cover w-full h-full" />
         </button>
       {/each}
     </div>
     {#if images.length > 4}
       <Button class="absolute bottom-2 right-2" on:click={() => openGallery(4)}>
         See all {images.length} photos
       </Button>
     {/if}
   </div>
 
   <!-- Project Information -->
   <div class="mb-6">
     <h1 class="text-3xl font-bold mb-2">{project.name}</h1>
     <p class="text-xl mb-2">{project.description}</p>
     <div class="flex gap-4 text-lg">
       <p><strong>Created:</strong> {project.creationTime ? new Date(project.creationTime).toLocaleDateString() : 'N/A'}</p>
     </div>
   </div>
 
   <!-- Analysis -->
   <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- Not Up to Code -->
    <Card.Root>
      <Card.Header>
        <Card.Title>Not Up to Code</Card.Title>
      </Card.Header>
      <Card.Content>
        <Accordion.Root>
          {#each notUpToCode as item, index}
            <Accordion.Item value={`not-up-to-code-${index}`}>
              <Accordion.Trigger>
                {item["code"] + " " + (item["summary"] ? `- ${item["summary"]}` : '')}
              </Accordion.Trigger>
              <Accordion.Content>
                <p><b>Comment:</b> {item["comment"]}</p>
                {#if item["recommendation"]}
                  <p><b>Recommendation:</b> {item["recommendation"]}</p>
                {/if}
              </Accordion.Content>
            </Accordion.Item>
          {/each}
        </Accordion.Root>
      </Card.Content>
    </Card.Root>

    <!-- Up to Code -->
    <Card.Root>
      <Card.Header>
        <Card.Title>Up to Code</Card.Title>
      </Card.Header>
      <Card.Content>
        <Accordion.Root>
          {#each upToCode as item, index}
          <Accordion.Item value={`up-to-code-${index}`}>
            <Accordion.Trigger>
              {item["code"] + " " + (item["summary"] ? `- ${item["summary"]}` : '')}
            </Accordion.Trigger>
            <Accordion.Content>
              <p><b>Comment:</b> {item["comment"]}</p>
              {#if item["recommendation"]}
                <p><b>Recommendation:</b> {item["recommendation"]}</p>
              {/if}
            </Accordion.Content>
          </Accordion.Item>
          {/each}
        </Accordion.Root>
      </Card.Content>
    </Card.Root>
  </div>
 </div>
 
 <!-- Expanded Gallery Modal -->
 {#if isGalleryOpen}
   <div class="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center">
     <div class="relative w-full h-full">
       <img
         src={images[currentIndex]}
         alt={`Full size image ${currentIndex + 1}`}
         class="object-contain w-full h-full"
       />
       <Button class="absolute top-4 right-4" on:click={closeGallery}>Close</Button>
       <Button class="absolute top-1/2 left-4 transform -translate-y-1/2" on:click={prevImage} disabled={currentIndex === 0}>Previous</Button>
       <Button class="absolute top-1/2 right-4 transform -translate-y-1/2" on:click={nextImage} disabled={currentIndex === images.length - 1}>Next</Button>
       <p class="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white">
         {currentIndex + 1} / {images.length}
       </p>
     </div>
   </div>
 {/if}
 
 <style>
   /* Add any additional styles here */
 </style>