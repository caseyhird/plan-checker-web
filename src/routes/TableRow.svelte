<script lang="ts">
    import { Badge } from "$lib/components/ui/badge/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import Ellipsis from "lucide-svelte/icons/ellipsis";

    import * as Table from "$lib/components/ui/table/index.js";
    
    export let product;
  </script>
  
  <Table.Row>
    <Table.Cell class="hidden sm:table-cell">
      <img alt="Product" class="aspect-square rounded-md object-cover" height="64" src={product.image} width="64" />
    </Table.Cell>
    <Table.Cell class="font-medium">{product.name}</Table.Cell>
    <Table.Cell><Badge variant="outline">{product.status}</Badge></Table.Cell>
    <Table.Cell class="hidden md:table-cell">{product.price}</Table.Cell>
    <Table.Cell class="hidden md:table-cell">{product.sales}</Table.Cell>
    <Table.Cell class="hidden md:table-cell">{product.createdAt}</Table.Cell>
    <Table.Cell>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild let:builder>
          <Button builders={[builder]} aria-haspopup="true" size="icon" variant="ghost">
            <Ellipsis class="h-4 w-4" />
            <span class="sr-only">Toggle menu</span>
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end">
          <DropdownMenu.Label>Actions</DropdownMenu.Label>
          <DropdownMenu.Item>Edit</DropdownMenu.Item>
          <DropdownMenu.Item>Delete</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Table.Cell>
  </Table.Row>
  