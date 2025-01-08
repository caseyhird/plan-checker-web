<script lang="ts">
    import LoaderCircle from "lucide-svelte/icons/loader-circle";
    import * as Card from "$lib/components/ui/card/index.js";
    import * as Form from "$lib/components/ui/form/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";

    import {
        type SuperValidated,
        type Infer,
        superForm,
    } from "sveltekit-superforms";
    import { zodClient } from "sveltekit-superforms/adapters";
    import { enhance } from "$app/forms";
    import { page } from "$app/stores";
    import { newProjectZodSchema } from "$lib/db/types.js";

    export let data: SuperValidated<Infer<typeof newProjectZodSchema>>;
    export let onSubmit;

    let isLoading: boolean = false;
    let submitError: string | null = null;

    let debounceTimeout: any = null; // reference for the debounce timeout
    let loadingZoningInfo: boolean = false;
    let zoningDistricts: string[] = [];
    let heightBulkDistricts: string[] = [];
    let specialUseDistricts: string[] = [];

    // form setup
    const formInfo = superForm(data, {
        validators: zodClient(newProjectZodSchema),
    });
    const { form: formData } = formInfo; // TODO: use enhance from here

    // Convert FileList to list of files since zod can't handle FileList
    const updateFiles = (event: Event) => {
        const files = (event.target as HTMLInputElement).files;
        if (files) {
            $formData.files = [...$formData.files, ...files];
        }
    };

    function removeFile(index: number) {
        formData.update((current) => {
            const newFiles = [...current.files];
            newFiles.splice(index, 1);
            return { ...current, files: newFiles };
        });
    }

    // TODO: replace with actual API call
    const getZoningInfo = async () => {
        console.log("Fetching zoning info for query:");
        loadingZoningInfo = true;

        // TODO: replace with actual API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        zoningDistricts = ["NC-S - neighborhood commercial, shopping center"];
        heightBulkDistricts = ["40-X"];
        specialUseDistricts = [
            "Central Neighborhoods Large Residence",
            "Family and Senior Housing Opportunity SUD",
        ];

        loadingZoningInfo = false;
    };

    const handleAddressChange = (e: InputEvent) => {
        // Clear any existing debounce timeout
        if (debounceTimeout) {
            clearTimeout(debounceTimeout);
        }
        const address = (e.target as HTMLInputElement)  .value;
        if (address.length === 0) {
            return;
        }
        // Set a new debounce timeout to delay the API call
        debounceTimeout = setTimeout(() => {
            getZoningInfo();
        }, 1000); // Delay of 1000ms before making the API call
    };
</script>

<div class="flex-grow h-full">
    <Card.Root class="h-full flex flex-col">
        <Card.Header>
            <Card.Title class="text-lg font-semibold">New Project</Card.Title>
            <Card.Description class="text-sm text-gray-500"
                >Fill out the details to create a new project.</Card.Description
            >
        </Card.Header>
        <Card.Content class="flex-grow">
            <form
                action="?/createProject"
                method="POST"
                enctype="multipart/form-data"
                class="flex flex-col h-full"
                use:enhance={() => {
                    isLoading = true;
                    return async ({ update }) => {
                        await update();
                        isLoading = false;

                        if ($page.status !== 200) {
                            submitError = $page.form.error;
                        } else {
                            onSubmit();
                        }
                    };
                }}
            >
                <Form.Field form={formInfo} name="address">
                    <Form.Control let:attrs>
                        <Form.Label>Address</Form.Label>
                        <Input
                            placeholder="Type an address..."
                            {...attrs}
                            bind:value={$formData.address}
                            class="border rounded w-full"
                            on:input={handleAddressChange}
                            autocomplete="off"
                        />
                    </Form.Control>
                    <Form.FieldErrors />
                </Form.Field>

                {#if loadingZoningInfo}
                    <p class="mt-2 text-blue-500">
                        Loading zoning information...
                    </p>
                {:else if zoningDistricts.length || heightBulkDistricts.length || specialUseDistricts.length}
                    <div class="mt-2 space-y-2">
                        {#if zoningDistricts.length}
                            <div>
                                <h3 class="text-sm font-semibold">
                                    Zoning Districts
                                </h3>
                                <ul class="list-disc text-sm ml-6">
                                    {#each zoningDistricts as district}
                                        <li>{district}</li>
                                    {/each}
                                </ul>
                            </div>
                        {/if}

                        {#if heightBulkDistricts.length}
                            <div>
                                <h3 class="text-sm font-semibold">
                                    Height & Bulk Districts
                                </h3>
                                <ul class="list-disc text-sm ml-6">
                                    {#each heightBulkDistricts as district}
                                        <li>{district}</li>
                                    {/each}
                                </ul>
                            </div>
                        {/if}

                        {#if specialUseDistricts.length}
                            <div>
                                <h3 class="text-sm font-semibold">
                                    Special Use Districts
                                </h3>
                                <ul class="list-disc text-sm ml-6">
                                    {#each specialUseDistricts as district}
                                        <li>{district}</li>
                                    {/each}
                                </ul>
                            </div>
                        {/if}
                    </div>
                {/if}
                <div class="mt-2">
                    <Form.Field form={formInfo} name="description">
                        <Form.Control let:attrs>
                            <Form.Label>Description</Form.Label>
                            <Textarea
                                {...attrs}
                                bind:value={$formData.description}
                                class="border rounded w-full p-2"
                            />
                        </Form.Control>
                        <Form.FieldErrors />
                    </Form.Field>
                </div>

                <Form.Field form={formInfo} name="files">
                    <Form.Control let:attrs>
                        <Form.Label>Plans</Form.Label>
                        <Input
                            type="file"
                            multiple
                            accept="application/pdf"
                            {...attrs}
                            on:change={updateFiles}
                            class="border rounded w-full p-2"
                        />
                    </Form.Control>
                    <Form.FieldErrors />
                </Form.Field>

                {#if $formData.files.length > 0}
                    <div class="mt-2 space-y-2">
                        <ul class="list-disc pl-5">
                            {#each $formData.files as file, index (file.name)}
                                <li class="flex justify-between items-center">
                                    <span>{file.name}</span>
                                    <button
                                        type="button"
                                        class="text-red-500 hover:underline"
                                        on:click={() => removeFile(index)}
                                    >
                                        x
                                    </button>
                                </li>
                            {/each}
                        </ul>
                    </div>
                {/if}

                <div class="flex-grow"></div>

                <Form.Button
                    class="mt-6 w-full bg-blue-600 text-white p-2 rounded end"
                    disabled={isLoading}
                >
                    {#if isLoading}
                        <LoaderCircle class="mr-2 h-4 w-4 animate-spin" />
                    {/if}
                    Submit
                </Form.Button>
                {#if submitError}
                    <p class="mt-4 text-red-500">Error: {submitError}</p>
                {/if}
            </form>
        </Card.Content>
    </Card.Root>
</div>
