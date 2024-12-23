<script lang="ts">
    import { goto } from "$app/navigation";
    import * as Table from "$lib/components/ui/table/index.js";
    import * as Form from "$lib/components/ui/form/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import type { PageData } from "./$types.js";
    import Modal from "$lib/components/Modal.svelte";
    import { zodClient } from "sveltekit-superforms/adapters";
    import { newPlanAnalysisTemplateZodSchema } from "$lib/db/types.js";
    import { superForm } from "sveltekit-superforms";

    export let data: PageData;
    let newTemplateModalOpen: boolean = false;

    const formInfo = superForm(data.newTemplateForm, {
        validators: zodClient(newPlanAnalysisTemplateZodSchema),
    });
    const { form: formData } = formInfo;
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
<Button on:click={() => (newTemplateModalOpen = true)}>New Template</Button>
<Modal
    open={newTemplateModalOpen}
    onClose={() => (newTemplateModalOpen = false)}
>
    <form action="?/createTemplate" method="POST" enctype="multipart/form-data">
        <Form.Field form={formInfo} name="name">
            <Form.Control let:attrs>
                <Form.Label>Name</Form.Label>
                <Input
                    {...attrs}
                    bind:value={$formData.name}
                    class="border rounded w-full p-2"
                />
            </Form.Control>
            <Form.FieldErrors />
        </Form.Field>
        <Button type="submit">Create</Button>
    </form>
</Modal>
