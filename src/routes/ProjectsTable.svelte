<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import { Badge } from "$lib/components/ui/badge/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import Ellipsis from "lucide-svelte/icons/ellipsis";
    import { goto } from "$app/navigation";
    import { type ProjectType } from "$lib/shared/zod_schema.js";
  
    export let projects: ProjectType[] = [];

    const getImageUrl = (filename: string) => {
      if (filename.startsWith("http")) {
        return filename;
      } else {
        return `/api/files/${filename}`;
      }
    }

    const deleteProject = async (id: string) => {
      projects = projects.filter(project => project.id !== id);
      await fetch(`/project/${id}`, { method: 'DELETE' });
    }
  </script>
  
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head class="hidden w-[100px] sm:table-cell"><span class="sr-only">Image</span></Table.Head>
        <Table.Head>Name</Table.Head>
        <Table.Head>Status</Table.Head>
        <Table.Head class="hidden md:table-cell">Created</Table.Head>
        <Table.Head class="hidden md:table-cell">Last Updated</Table.Head>
        <Table.Head><span class="sr-only">Actions</span></Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each projects as project}
        <Table.Row on:click={() => goto(`/project/${project.id}`)}>
          <Table.Cell class="hidden sm:table-cell">
            <img alt="Product" class="aspect-square rounded-md object-cover" height="64" src={getImageUrl(project.image_urls[0])} width="64" />
          </Table.Cell>
          <Table.Cell class="font-medium">{project.name}</Table.Cell>
          <Table.Cell><Badge variant="outline">{project.status}</Badge></Table.Cell>
          <Table.Cell class="hidden md:table-cell">
            {
              new Date(project.creation_time).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })
            }
          </Table.Cell>
          <Table.Cell class="hidden md:table-cell">
            {
              new Date(project.creation_time).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })
            }
          </Table.Cell>
          <Table.Cell>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild let:builder>
                <Button builders={[builder]} aria-haspopup="true" size="icon" variant="ghost" on:click={(event) => {
                  event.stopPropagation()
                }}>
                  <Ellipsis class="h-4 w-4" />
                  <span class="sr-only">Toggle menu</span>
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end">
                <DropdownMenu.Label>Actions</DropdownMenu.Label>
                <DropdownMenu.Item>Edit</DropdownMenu.Item>
                <DropdownMenu.Item on:click={() => deleteProject(project.id ?? '')}>Delete</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
  