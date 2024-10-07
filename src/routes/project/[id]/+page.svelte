<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
  import { type ProjectType } from '$lib/shared/schema.js';

  export let data;
  let project: ProjectType = data.project as ProjectType;
  let currentIndex = 0;

  const prevImage = () => {
    if (currentIndex > 0) currentIndex--;
  };

  const nextImage = () => {
    if (currentIndex < project.images.length - 1) currentIndex++;
  };

  const openImageGallery = (index: number) => {
    currentIndex = index;
    // You might want to implement a modal or fullscreen gallery view here
  };
</script>

<div class="container mx-auto p-4">
  <!-- Image Gallery -->
  <div class="relative mb-6">
    <div class="grid grid-cols-4 gap-2">
      {#each project.images.slice(0, 4) as image, index}
        <button
          type="button"
          class="aspect-w-16 aspect-h-9"
          on:click={() => openImageGallery(index)}
          on:keydown={(e) => e.key === 'Enter' && openImageGallery(index)}
        >
          <img src={image} alt={`Project image ${index + 1}`} class="object-cover w-full h-full" />
        </button>
      {/each}
    </div>
    {#if project.images.length > 4}
      <Button class="absolute bottom-2 right-2" on:click={() => openImageGallery(4)}>
        See all {project.images.length} photos
      </Button>
    {/if}
  </div>

  <!-- Project Information -->
  <div class="mb-6">
    <h1 class="text-3xl font-bold mb-2">{project.name}</h1>
    <p class="text-xl mb-2">{project.description}</p>
    <div class="flex gap-4 text-lg">
      <p><strong>Status:</strong> {project.status}</p>
      <p><strong>Created:</strong> {new Date(project.createdAt).toLocaleDateString()}</p>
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

<style>
  /* Add any additional styles here */
</style>