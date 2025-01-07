<script lang="ts">
  import * as Table from "$lib/components/ui/table/index.js";
  import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import Ellipsis from "lucide-svelte/icons/ellipsis";
  import { goto } from "$app/navigation";
  import { type ProjectType } from "$lib/db/types.js";

  export let currentProfileId: string;
  export let projects: {
    project: ProjectType;
    owner: { id: string; name: string };
  }[] = [];
  export let onShareProject: ((id: string) => void) | null = null;

  const deleteProject = async (id: string) => {
    projects = projects.filter((project) => project.project.id !== id);
    await fetch(`/project/${id}`, { method: "DELETE" });
  };
</script>

<Table.Root class="w-full overflow-hidden">
  <Table.Header class="bg-primary/10 text-sm text-foreground font-medium">
    <Table.Row>
      <Table.Head class="bg-muted/70 text-muted-foreground text-sm font-medium">
        <span class="sr-only">Image</span>
      </Table.Head>
      <Table.Head class="bg-muted/70 text-muted-foreground text-sm font-medium"
        >Name</Table.Head
      >
      <Table.Head class="bg-muted/70 text-muted-foreground text-sm font-medium"
        >Owner</Table.Head
      >
      <Table.Head class="bg-muted/70 text-muted-foreground text-sm font-medium"
        >Created</Table.Head
      >
      <Table.Head class="bg-muted/70 text-muted-foreground text-sm font-medium"
        ><span class="sr-only">Actions</span></Table.Head
      >
    </Table.Row>
  </Table.Header>

  <Table.Body class="divide-y divide-border">
    {#each projects as project, index}
      <!-- 
        Use :odd or :even for zebra striping. 
        Tailwind supports 'odd:' or 'even:' variants
      -->
      <Table.Row
        class="{index % 2 === 0 
        ? 'bg-background' 
        : 'bg-primary/1'} hover:bg-primary/20 transition-colors cursor-pointer"

        on:click={() => goto(`/project/${project.project.id}`)}
      >
        <Table.Cell class="hidden sm:table-cell px-4 py-2">
          {@const isPDF = project.project.fileUrls?.every((url) =>
            url.endsWith(".pdf"),
          )}
          <img
            alt="Product"
            class="aspect-square rounded-md object-cover"
            height="64"
            src={!isPDF && project.project.fileUrls
              ? project.project.fileUrls[0]
              : "/plans_5214DiamnondHts/plans_5214DiamnondHts-01.png"}
            width="64"
          />
        </Table.Cell>

        <Table.Cell class="px-4 py-2 font-medium">
          {project.project.name}
        </Table.Cell>

        <Table.Cell class="px-4 py-2">
          {project.owner.name}
        </Table.Cell>

        <Table.Cell class="hidden md:table-cell px-4 py-2">
          {#if project.project.creationTime}
            {new Date(project.project.creationTime).toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          {:else}
            N/A
          {/if}
        </Table.Cell>

        <!-- Dropdown Menu -->
        <Table.Cell class="px-4 py-2 text-right">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild let:builder>
              <Button
                builders={[builder]}
                aria-haspopup="true"
                size="icon"
                variant="ghost"
                on:click={(event) => event.stopPropagation()}
              >
                <Ellipsis class="h-4 w-4" />
                <span class="sr-only">Toggle menu</span>
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end">
              <DropdownMenu.Label>Actions</DropdownMenu.Label>
              {#if onShareProject && project.owner.id === currentProfileId}
                <DropdownMenu.Item
                  on:click={() => onShareProject(project.project.id)}
                  >Share</DropdownMenu.Item
                >
              {/if}
              <DropdownMenu.Item
                on:click={() => deleteProject(project.project.id)}
                >Delete</DropdownMenu.Item
              >
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
