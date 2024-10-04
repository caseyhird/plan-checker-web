<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
  import { projectSchema } from '$lib/shared/schema.js';

  export let data;
  let project = projectSchema.parse(data.project);
  let currentIndex = 0;

  const prevImage = () => {
    if (currentIndex > 0) currentIndex--;
  };

  const nextImage = () => {
    if (currentIndex < project.images.length - 1) currentIndex++;
  };
</script>

<div class="container mx-auto p-4 h-screen flex flex-row gap-6">
<!-- Left Section: Project Info and Images -->
<div class="flex-1 flex flex-col justify-between gap-4">
  <!-- Project Info (top-left) -->
  <Card.Root class="flex-none h-1/2">
    <Card.Header>
      <Card.Title>{project.name}</Card.Title>
      <Card.Description>{project.description}</Card.Description>
    </Card.Header>
    <Card.Content>
      <p>Status: {project.status}</p>
      <p>Price: {project.price}</p>
      <p>Sales: {project.sales}</p>  
      <p>Created At: {project.createdAt}</p>
    </Card.Content>
  </Card.Root>

  {#if project?.images?.length > 0}
    <!-- Image Gallery (bottom-left) -->
    <Card.Root class="relative flex-none h-1/2">
      <div class="w-full h-full flex items-center justify-center">
        <img
          src={project.images[currentIndex]}
          alt={`Image ${currentIndex + 1}`}
          class="w-full h-full object-cover"
        />
      </div>
      <div class="absolute bottom-4 left-0 right-0 flex justify-between px-4">
        <Button on:click={prevImage} disabled={currentIndex === 0}>
          Previous
        </Button>
        <Button on:click={nextImage} disabled={currentIndex === project.images.length - 1}>
          Next
        </Button>
      </div>
      <p class="mt-4 text-center">
        {currentIndex + 1} / {project.images.length}
      </p>
    </Card.Root>
  {/if}
</div>

<!-- Right Section: Analysis -->
<div class="flex-1">
  <Card.Root class="h-full">
    <Card.Header>
      <Card.Title>Analysis</Card.Title>
    </Card.Header>
    <Card.Content class="flex-1">
      <p>{project.analysis}</p>
    </Card.Content>
    <Card.Footer>
      <p>Analysis Footer</p>
    </Card.Footer>
  </Card.Root>
</div>
</div>

<style>
.container {
  height: 100vh; /* Full viewport height */
}
</style>
