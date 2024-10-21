<script lang="ts">
    import { goto } from "$app/navigation";
    import * as Table from "$lib/components/ui/table/index.js";
    import { CircleCheck } from "lucide-svelte";
    import { Pencil } from 'lucide-svelte';

    type SubmissionType = {
        id: string;
        owner: string;
        attachment: string;
    }
    export let submissions: SubmissionType[];
    export let type: string;
</script>

<div class="w-full overflow-auto">
<Table.Root >
    <Table.Header>
      <Table.Row>
        <Table.Head>Owner</Table.Head>
        <Table.Head>Attachment</Table.Head>
        <Table.Head><span class="sr-only">Actions</span></Table.Head>
      </Table.Row>
    </Table.Header> 
    <Table.Body>
      {#each submissions as submission}
        <Table.Row on:click={() => {
            goto(`/submission`);
        }}>
          <Table.Cell class="font-medium">{submission.owner}</Table.Cell>
          <Table.Cell>
            {#if submission.attachment}
          <div class="flex items-center">
            <i class="fas fa-file-word text-blue-500 mr-2"></i>
            <a 
              href={submission.attachment} 
              target="_blank" 
              download 
              class="text-blue-600 hover:text-blue-900 hover:underline font-medium"
            >
              {submission.attachment.split('/').pop()}
            </a>
          </div>
        {/if}
          </Table.Cell>
          <Table.Cell>  
            {#if type === "check"}
              <CircleCheck class="w-4 h-4" style="color: green;" />
            {/if}
            {#if type === "pencil"}
              <Pencil class="w-4 h-4" style="color: blue;" />
            {/if}
          </Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
</div>