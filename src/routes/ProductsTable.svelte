<script lang="ts">
    import { Badge } from "$lib/components/ui/badge/index.js";
    import * as Table from "$lib/components/ui/table/index.js";
    import TableRow from './TableRow.svelte';
  
    export let products: any[] = [];
  </script>
  
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head class="hidden w-[100px] sm:table-cell"><span class="sr-only">Image</span></Table.Head>
        <Table.Head>Name</Table.Head>
        <Table.Head>Status</Table.Head>
        <Table.Head class="hidden md:table-cell">Price</Table.Head>
        <Table.Head class="hidden md:table-cell">Total Sales</Table.Head>
        <Table.Head class="hidden md:table-cell">Created at</Table.Head>
        <Table.Head><span class="sr-only">Actions</span></Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each products as product}
        <TableRow {product} />
      {/each}
    </Table.Body>
  </Table.Root>
  