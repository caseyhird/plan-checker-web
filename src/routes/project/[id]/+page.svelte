<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
  import { type ProjectType } from '$lib/shared/schema.js';

  export let data;
  let project: ProjectType = data.project as ProjectType;
  console.log(project);
  let currentIndex = 0;
  let isGalleryOpen = false;

  // TODO: only for demo since we are referencing temp files from local storage
  const images = project.image_urls.map(image_url => {
    if (image_url.startsWith("http")) {
      return image_url;
    } else {
      return `/api/files/${image_url}`;
    }
  });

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
      <p><strong>Status:</strong> {project.status}</p>
      <p><strong>Created:</strong> {new Date(project.creation_time).toLocaleDateString()}</p>
    </div>
  </div>

  <!-- Analysis -->
  <Card.Root>
    <Card.Header>
      <Card.Title>Analysis</Card.Title>
    </Card.Header>
    <Card.Content>
      <p>{project.analysis}</p>
    </Card.Content>
  </Card.Root>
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