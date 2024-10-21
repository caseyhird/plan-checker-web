<script lang="ts">
  import * as Tabs from "$lib/components/ui/tabs/index.js";
  import SubmissionTable from './SubmissionTable.svelte';
  import { type ProjectType } from '$lib/ent/projects/schema.js';

  export let data;
  let project: ProjectType = data.project as ProjectType;

  const images = project.imageUrls ?? ["bruh"];
  const image = images[0];

  const defaultTab = project.name === "The American Dream" ? "submitted" : "graded";


  const gradedSubmissions = [
    {
        id: "1",
        owner: "Todd Anderson",
        attachment: "Moral Vision in Maycomb"
    },
    {
        id: "2",
        owner: "Charlie Dalton",
        attachment: "The Mockingbird's Message"
    }
  ];

  const submissions = [
        {
            id: "3",
            owner: "Neil Perry",
            attachment: "Beyond the Green Light"
        },
    ];
 </script>
 
 <div class="container mx-auto p-4">
  <!-- Main Image Gallery -->
  <div class="relative mb-6">
    <div class="grid grid-cols-[1fr_3fr] gap-2">
      <img src={image} alt={`Project image`} class="object-cover w-full h-full" />
      
      <!-- Project Information -->
      <div class="ml-8">
        <h1 class="text-3xl font-bold mb-2">{project.name}</h1>
        <p class="text-xl mb-2">{project.description}</p>
        <div class="flex gap-4 text-lg">
          <p><strong>Due Date:</strong> {project.creationTime ? new Date(project.creationTime).toLocaleDateString() : 'N/A'}</p>
        </div>
      </div>
    </div>
  </div>

   <Tabs.Root value={defaultTab}>
    <Tabs.List>
        <Tabs.Trigger value="submitted">Submitted</Tabs.Trigger>
        <Tabs.Trigger value="graded">Graded</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="submitted">
      <div class="flex flex-wrap justify-between gap-6">
        <SubmissionTable submissions={submissions} type="pencil" />
        </div>
      </Tabs.Content>
      <Tabs.Content value="graded">
        <div class="flex flex-wrap justify-between gap-6">
          <SubmissionTable submissions={gradedSubmissions} type="check" />
          </div>
        </Tabs.Content>
    </Tabs.Root>
 </div>
 
 <style>
   /* Add any additional styles here */
 </style>