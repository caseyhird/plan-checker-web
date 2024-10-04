<script lang="ts">
    import * as Card from "$lib/components/ui/card/index.js";
    import X from "lucide-svelte/icons/x";
    import * as Form from "$lib/components/ui/form/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { projectSchema, type Project } from "$lib/shared/schema.js";
    import {
        type SuperValidated,
        type Infer,
        superForm,
    } from "sveltekit-superforms";
    import { zodClient } from "sveltekit-superforms/adapters";

    export let data: SuperValidated<Infer<Project>>;
    export let isOpen: boolean;
    export let onClose: () => void;

    const form = superForm(data, {
        validators: zodClient(projectSchema),
    });
    const { form: formData, enhance } = form;
</script>

{#if isOpen}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div class="bg-white rounded shadow-lg relative w-96 h-96"> <!-- Fixed width and height -->
            <button class="absolute top-2 right-2 text-gray-600 hover:text-gray-800" on:click={onClose}>
                <X class="h-6 w-6" />
            </button>
            <Card.Root class="h-full">
                <Card.Header>
                    <Card.Title>New Project</Card.Title>
                    <Card.Description>Create a new project</Card.Description>
                </Card.Header>
                <Card.Content class="h-full">
                    <form action="?/createProject" method="POST" use:enhance>
                        <Form.Field {form} name="name">
                          <Form.Control let:attrs>
                            <Form.Label>Project Name</Form.Label>
                            <Input {...attrs} bind:value={$formData.name} />
                          </Form.Control>
                          <Form.FieldErrors />
                        </Form.Field>
                        <Form.Field {form} name="description">
                            <Form.Control let:attrs>
                                <Form.Label>Project Description</Form.Label>
                                <Input {...attrs} bind:value={$formData.description} />
                            </Form.Control>
                            <Form.FieldErrors />
                        </Form.Field>
                        <Form.Button>Submit</Form.Button>
                      </form>
                </Card.Content>
            </Card.Root>
        </div>
    </div>
{/if}

<style>
    /* Add styles for your modal if needed */
</style>
