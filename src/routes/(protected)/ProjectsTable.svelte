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

<Table.Root
  class="w-full overflow-hidden rounded-lg shadow-lg border border-border bg-card"
>
  <Table.Header class="bg-muted/70 text-muted-foreground text-sm font-semibold">
    <Table.Row>
      <Table.Head class="hidden sm:table-cell px-4 py-3">
        <span class="sr-only">Image</span>
      </Table.Head>
      <Table.Head class="px-4 py-3">Address</Table.Head>
      <Table.Head class="px-4 py-3">Owner</Table.Head>
      <Table.Head class="hidden md:table-cell px-4 py-3">Created</Table.Head>
      <Table.Head class="px-4 py-3 text-right">
        <span class="sr-only">Actions</span>
      </Table.Head>
    </Table.Row>
  </Table.Header>

  <Table.Body class="divide-y divide-border">
    {#each projects as project, index}
      <Table.Row
        class="{index % 2 === 0
          ? 'bg-background'
          : 'bg-muted/50'} hover:bg-primary/10 transition-colors cursor-pointer"
        on:click={() => goto(`/project/${project.project.id}`)}
      >
        <Table.Cell class="hidden sm:table-cell px-4 py-3">
          {@const isPDF = project.project.fileUrls?.every((url) =>
            url.endsWith(".pdf"),
          )}
          <img
            alt="Project"
            class="aspect-square rounded-md object-cover shadow-sm"
            height="64"
            src={!isPDF && project.project.fileUrls
              ? project.project.fileUrls[0]
              : "/plans_5214DiamnondHts/plans_5214DiamnondHts-01.png"}
            width="64"
          />
        </Table.Cell>

        <Table.Cell class="px-4 py-3 font-medium text-foreground">
          {(project.project.address ?? "").split(",")[0]}
        </Table.Cell>

        <Table.Cell class="px-4 py-3 text-muted-foreground">
          {project.owner.name}
        </Table.Cell>

        <Table.Cell
          class="hidden md:table-cell px-4 py-3 text-muted-foreground"
        >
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
        <Table.Cell class="px-4 py-3 text-right">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild let:builder>
              <Button
                builders={[builder]}
                aria-haspopup="true"
                size="icon"
                variant="ghost"
                class="hover:bg-muted/50 bg-muted/100 text-muted-foreground transition-colors"
                on:click={(event) => event.stopPropagation()}
              >
                <Ellipsis class="h-5 w-5" />
                <span class="sr-only">Toggle menu</span>
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content
              align="end"
              class="bg-card text-card-foreground shadow-md rounded-md"
            >
              <DropdownMenu.Label
                class="text-sm font-semibold text-muted-foreground mb-1"
              >
                Actions
              </DropdownMenu.Label>
              {#if onShareProject && project.owner.id === currentProfileId}
                <DropdownMenu.Item
                  on:click={() => onShareProject(project.project.id)}
                  class="hover:bg-muted/20 px-3 py-2 rounded-md transition-all"
                  >Share</DropdownMenu.Item
                >
              {/if}
              <DropdownMenu.Item
                on:click={() => deleteProject(project.project.id)}
                class="hover:bg-muted/20 px-3 py-2 rounded-md transition-all"
                >Delete</DropdownMenu.Item
              >
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
