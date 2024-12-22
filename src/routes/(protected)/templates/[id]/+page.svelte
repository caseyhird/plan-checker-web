<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import type { PageData } from "./$types.js";

    export let data: PageData;
</script>

<Table.Root>
    <Table.Header>
        <Table.Row>
            <Table.Head>Type</Table.Head>
            <Table.Head>Title</Table.Head>
            <Table.Head>Content</Table.Head>
            <Table.Head>Question</Table.Head>
        </Table.Row>
    </Table.Header>
    <Table.Body>
        {#each data.templateItems as templateItem}
            <Table.Row>
                <Table.Cell class="font-medium">{templateItem.type}</Table.Cell>
                <Table.Cell class="font-medium">{templateItem.title}</Table.Cell>
                <Table.Cell class="font-medium">{templateItem.content}</Table.Cell>
                <Table.Cell class="font-medium">{templateItem.question}</Table.Cell>
            </Table.Row>
        {/each}
    </Table.Body>
</Table.Root>
