<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import * as Form from "$lib/components/ui/form/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import Modal from "$lib/components/Modal.svelte";
    import { zodClient } from "sveltekit-superforms/adapters";
    import { newPlanAnalysisTemplateItemZodSchema } from "$lib/db/types.js";
    import { superForm } from "sveltekit-superforms";
    import type { PageData } from "./$types.js";

    export let data: PageData;
    let newTemplateItemModalOpen = false;

    const formInfo = superForm(data.newTemplateItemForm, {
        validators: zodClient(newPlanAnalysisTemplateItemZodSchema),
    });
    const { form: formData } = formInfo;

    let templateItems = data.templateItems;

    const deleteTemplateItem = async (itemId: string) => {
        templateItems = templateItems.filter(item => item.id !== itemId);
        await fetch(`/templates/${itemId}`, {
            method: 'DELETE',
        });
    }
</script>

<Table.Root>
    <Table.Header>
        <Table.Row>
            <Table.Head>Type</Table.Head>
            <Table.Head>Title</Table.Head>
            <Table.Head>Content</Table.Head>
            <Table.Head>Question</Table.Head>
            <Table.Head></Table.Head>
        </Table.Row>
    </Table.Header>
    <Table.Body>
        {#each templateItems as templateItem}
            <Table.Row>
                <Table.Cell class="font-medium">{templateItem.type}</Table.Cell>
                <Table.Cell class="font-medium">{templateItem.title}</Table.Cell
                >
                <Table.Cell class="font-medium"
                    >{templateItem.content}</Table.Cell
                >
                <Table.Cell class="font-medium"
                    >{templateItem.question}</Table.Cell
                >
                <Table.Cell>
                    <Button variant="destructive" on:click={() => deleteTemplateItem(templateItem.id)}>Delete</Button>
                </Table.Cell>
            </Table.Row>
        {/each}
    </Table.Body>
</Table.Root>
<Button on:click={() => (newTemplateItemModalOpen = true)}
    >New Template Item</Button
>
<Modal
    open={newTemplateItemModalOpen}
    onClose={() => (newTemplateItemModalOpen = false)}
>
    <form
        action="?/createTemplateItem"
        method="POST"
        enctype="multipart/form-data"
        class="flex flex-col gap-4 w-full m-4"
    >
        <Form.Field form={formInfo} name="type">
            <Form.Control let:attrs>
                <Form.Label>Type</Form.Label>
                <Input
                    {...attrs}
                    bind:value={$formData.type}
                    class="border rounded w-full p-2"
                />
            </Form.Control>
            <Form.FieldErrors />
        </Form.Field>
        <Form.Field form={formInfo} name="title">
            <Form.Control let:attrs>
                <Form.Label>Title</Form.Label>
                <Input
                    {...attrs}
                    bind:value={$formData.title}
                    class="border rounded w-full p-2"
                />
            </Form.Control>
            <Form.FieldErrors />
        </Form.Field>
        <Form.Field form={formInfo} name="content">
            <Form.Control let:attrs>
                <Form.Label>Content</Form.Label>
                <Input
                    {...attrs}
                    bind:value={$formData.content}
                    class="border rounded w-full p-2"
                />
            </Form.Control>
            <Form.FieldErrors />
        </Form.Field>
        <Form.Field form={formInfo} name="question">
            <Form.Control let:attrs>
                <Form.Label>Question</Form.Label>
                <Input
                    {...attrs}
                    bind:value={$formData.question}
                    class="border rounded w-full p-2"
                />
            </Form.Control>
            <Form.FieldErrors />
        </Form.Field>
        <Button type="submit">Create</Button>
    </form>
</Modal>
