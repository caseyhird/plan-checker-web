<script lang="ts">
    import { goto } from "$app/navigation";
    import * as Table from "$lib/components/ui/table/index.js";
    import type { PageData } from "./$types.js";

    export let data: PageData;
</script>

<Table.Root>
    <Table.Header>
        <Table.Row>
            <Table.Head>Name</Table.Head>
        </Table.Row>
    </Table.Header>
    <Table.Body>
        {#each data.templates as template}
            <Table.Row on:click={() => goto(`/templates/${template.id}`)}>
                <Table.Cell class="font-medium">{template.name}</Table.Cell>
            </Table.Row>
        {/each}
    </Table.Body>
</Table.Root>
