<script lang="ts">
    import * as Card from "$lib/components/ui/card/index.js";
    import X from "lucide-svelte/icons/x";
    import * as Form from "$lib/components/ui/form/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { projectSchema, type Project } from "$lib/shared/schema.js";
    import SuperDebug, {
        type SuperValidated,
        type Infer,
        superForm,
    } from "sveltekit-superforms";
    import { zodClient } from "sveltekit-superforms/adapters";

    export let data: SuperValidated<Infer<Project>>;
    export let isOpen: boolean;
    export let onClose: () => void;
    let images: FileList;

    const form = superForm(data, {
        validators: zodClient(projectSchema),
    });
    const { form: formData, enhance } = form;

    const handleImageChange = (e: Event) => {
        const input = e.target as HTMLInputElement;
        if (input.files) {
            // Convert files to base64 and store for preview
            const images = Array.from(input.files).map(file => URL.createObjectURL(file)); // Store image URLs for preview
            $formData.images = [...$formData.images, ...images];
        }
        console.log($formData.images);
    };
</script>

{#if isOpen}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div class="bg-white rounded-lg shadow-lg relative w-[36rem] max-w-full p-6 space-y-6"> <!-- Adjusted width and height -->
            <!-- Close button -->
            <button class="absolute top-3 right-3 text-gray-600 hover:text-gray-800" on:click={onClose}>
                <X class="h-6 w-6" />
            </button>
            <Card.Root>
                <Card.Header>
                    <Card.Title class="text-lg font-semibold">New Project</Card.Title>
                    <Card.Description class="text-sm text-gray-500">Fill out the details to create a new project.</Card.Description>
                </Card.Header>
                <Card.Content>
                    <form action="?/createProject" method="POST" enctype="multipart/form-data" use:enhance>
                        <Form.Field {form} name="name">
                            <Form.Control let:attrs>
                                <Form.Label>Project Name</Form.Label>
                                <Input {...attrs} bind:value={$formData.name} class="border rounded w-full p-2" />
                            </Form.Control>
                            <Form.FieldErrors />
                        </Form.Field>
                      
                        <Form.Field {form} name="description">
                            <Form.Control let:attrs>
                                <Form.Label>Project Description</Form.Label>
                                <Input {...attrs} bind:value={$formData.description} class="border rounded w-full p-2" />
                            </Form.Control>
                            <Form.FieldErrors />
                        </Form.Field>

                        <input type="file" multiple accept="image/*" bind:files={images} class="border rounded w-full p-2" />

                      
                        <!-- Old image upload field
                        <Form.Field {form} name="images">
                            <Form.Control let:attrs>
                                <Form.Label>Upload Images</Form.Label>
                                <Input type="file" multiple accept="image/*" {...attrs} bind:value={$formData.images} class="border rounded w-full p-2" />
                            </Form.Control>
                            <Form.FieldErrors />
                        </Form.Field>
                        -->

                        <!-- New images field 
                        <Form.Fieldset {form} name="images">
                            <div class="mb-4">
                              <Form.Legend class="text-base">Images</Form.Legend>
                            </div>
                            <div class="space-y-2">
                                <Form.Control let:attrs>
                                    {#each $formData.images as image}
                                        <Input type="file" accept="image/*" {...attrs} value={image} class="border rounded w-full p-2" />
                                    {/each}
                                    <Input type="file" accept="image/*" {...attrs} on:change={handleImageChange} class="border rounded w-full p-2" />
                                </Form.Control>
                              <Form.FieldErrors />
                            </div>
                          </Form.Fieldset>-->

                        <!-- New images field again
                        <Form.Field {form} name="images">
                            <Form.Control let:attrs>
                                <Form.Label>Upload Images</Form.Label>
                                <input type="file" multiple accept="image/*" {...attrs} bind:files={$formData.images} class="border rounded w-full p-2" />
                            </Form.Control>
                            <Form.FieldErrors />
                        </Form.Field>
                        -->

                        <!-- Display Uploaded Images -->
                        {#if $formData.images.length > 0}
                            <div class="mt-4 space-y-2">
                                <p class="font-semibold text-sm">Images Preview:</p>
                                <div class="grid grid-cols-3 gap-4">
                                    {#each $formData.images as image (image)}
                                        <div class="relative w-full h-24 rounded overflow-hidden border">
                                            <img src={image} alt="Preview" class="object-cover w-full h-full" />
                                        </div>
                                    {/each}
                                </div>
                            </div>
                        {/if}

                        <!-- Submit Button -->
                        <Form.Button class="mt-6 w-full bg-blue-600 text-white p-2 rounded">Submit</Form.Button>
                    </form>
                    <SuperDebug data={$formData} />
                </Card.Content>
            </Card.Root>
        </div>
    </div>
{/if}

<style>
    /* Add any additional styles for your modal here if needed */
</style>
