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
    import { newProjectZodSchema } from "$lib/ent/projects/schema.js";
    // import * as Command from "$lib/components/ui/command/index.js"; // Import ShadCN components

    export let data: SuperValidated<Infer<typeof newProjectZodSchema>>;
    export let onSubmit;

    let isLoading: boolean = false;
    let submitError: string | null = null;

    let suggestions: Array<any> = []; // stores address suggestions
    let loadingSuggestions: boolean = false; // loading state for suggestions
    let debounceTimeout: any = null; // reference for the debounce timeout

    // form setup
    const formInfo = superForm(data, {
        validators: zodClient(newProjectZodSchema),
    });
    const { form: formData } = formInfo; // TODO: use enhance from here

    // Convert FileList to list of files since zod can't handle FileList
    const handleImageChange = (event: Event) => {
        const files = (event.target as HTMLInputElement).files;
        if (files) {
            $formData.files = [...$formData.files, ...files];
        }
    };

    // Fetch address suggestions from Nominatim API
    const fetchSuggestions = async (query: string) => {
        console.log("Fetching suggestions for query:", query);
        if (!query) {
            suggestions = [];
            return;
        }

        loadingSuggestions = true;

        try {
            const response = await fetch(
                // `https://nominatim.openstreetmap.org/search?street=${encodeURIComponent(query)}&city=San%20Francisco&state=California&country=United%20States&format=json&addressdetails=1&limit=5`,
                `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + ", San Francisco, California, United States")}&format=json&addressdetails=1&limit=5`,
            );

            const data = await response.json();

            suggestions = data; // store results
        } catch (error) {
            console.error("Error fetching suggestions:", error);
        } finally {
            loadingSuggestions = false;
        }
    };

    // Handle input change in address field with debounce
    const handleAddressChange = (event: Event) => {
        const input = event.target as HTMLInputElement;
        const address = input.value;

        // Clear any existing debounce timeout
        if (debounceTimeout) {
            clearTimeout(debounceTimeout);
        }

        // Set a new debounce timeout to delay the API call
        debounceTimeout = setTimeout(() => {
            fetchSuggestions(address);
        }, 400); // Delay of 500ms before making the API call
    };

    // Handle suggestion selection
    const handleSuggestionSelect = (suggestion: any) => {
        $formData.address = suggestion.display_name; // Set the input value to the selected suggestion
        // suggestions = []; // Clear suggestions to hide dropdown
    };
</script>

<Card.Root>
    <Card.Header>
        <Card.Title class="text-lg font-semibold">New Project</Card.Title>
        <Card.Description class="text-sm text-gray-500"
            >Fill out the details to create a new project.</Card.Description
        >
    </Card.Header>
    <Card.Content>
        <form
            action="?/createProject"
            method="POST"
            enctype="multipart/form-data"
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
            <Form.Field form={formInfo} name="name">
                <Form.Control let:attrs>
                    <Form.Label>Project Name</Form.Label>
                    <Input
                        {...attrs}
                        bind:value={$formData.name}
                        class="border rounded w-full p-2"
                    />
                </Form.Control>
                <Form.FieldErrors />
            </Form.Field>

            <Form.Field form={formInfo} name="address">
                <Form.Control let:attrs>
                    <Form.Label>Address</Form.Label>
                    <Input
                        {...attrs}
                        bind:value={$formData.address}
                        class="border rounded w-full p-2"
                    />
                </Form.Control>
                <Form.FieldErrors />
            </Form.Field>

            <!-- Change address field to Google Places API -->
            <!-- <Form.Field form={formInfo} name="address">
                <Form.Control let:attrs>
                    <Form.Label>Address</Form.Label>

                    <Command.Root
                        class="max-w-[450px] rounded-lg border shadow-md"
                    >
                        <Input
                            placeholder="Type an address..."
                            {...attrs}
                            bind:value={address}
                            class="border rounded w-full p-2"
                            on:input={handleAddressChange}
                        />
                        <Command.List>
                            <Command.Group heading="Suggestions">
                                {#each suggestions as suggestion (suggestion.place_id)}
                                    <Command.Item
                                        on:click={() =>
                                            handleSuggestionSelect(suggestion)}
                                    >
                                        {suggestion.display_name}
                                    </Command.Item>
                                {/each}
                            </Command.Group>
                        </Command.List>
                    </Command.Root>

                    {#if suggestions.length === 0 && address !== ""}
                        <div class="mt-2 text-gray-500">
                            No suggestions found
                        </div>
                    {/if}
                </Form.Control>
                <Form.FieldErrors />
            </Form.Field> -->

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

            <Form.Field form={formInfo} name="files">
                <Form.Control let:attrs>
                    <Form.Label>Plans</Form.Label>
                    <Input
                        type="file"
                        multiple
                        accept="application/pdf"
                        {...attrs}
                        on:change={handleImageChange}
                        class="border rounded w-full p-2"
                    />
                </Form.Control>
                <Form.FieldErrors />
            </Form.Field>

            {#if $formData.files.length > 0}
                <div class="mt-4 space-y-2">
                    <div class="grid grid-cols-3 gap-4">
                        {#each $formData.files as file (file)}
                            {@const fileUrl = file.name.endsWith(".pdf")
                                ? "/plans_5214DiamnondHts/plans_5214DiamnondHts-01.png"
                                : URL.createObjectURL(file)}
                            <div
                                class="relative w-full h-24 rounded overflow-hidden border"
                            >
                                <img
                                    src={fileUrl}
                                    alt="Preview"
                                    class="object-cover w-full h-full"
                                />
                            </div>
                        {/each}
                    </div>
                </div>
            {/if}

            <Form.Button
                class="mt-6 w-full bg-blue-600 text-white p-2 rounded"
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
