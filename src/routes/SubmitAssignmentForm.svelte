<script lang="ts">
    import LoaderCircle from "lucide-svelte/icons/loader-circle";
    import * as Card from "$lib/components/ui/card/index.js";
    import * as Form from "$lib/components/ui/form/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import {
        type SuperValidated,
        type Infer,
        superForm,
    } from "sveltekit-superforms";
    import { zodClient } from "sveltekit-superforms/adapters";
    import { enhance } from '$app/forms';
    import { newProjectZodSchema } from '$lib/ent/projects/schema.js';

    export let data: SuperValidated<Infer<typeof newProjectZodSchema>>;
    export let onSubmit: () => void;
    let isLoading: boolean = false;
    let submitError: string | null = null;

    const formInfo = superForm(data, {
        validators: zodClient(newProjectZodSchema),
    });

</script>

<Card.Root>
    <Card.Header>
        <Card.Title class="text-lg font-semibold">Submit Assignment</Card.Title>
    </Card.Header>
    <Card.Content>
        <form 
            enctype="multipart/form-data" 
            on:submit={async () => {
                isLoading = true;
                // wait 1 second
                await new Promise(resolve => setTimeout(resolve, 1000));
                isLoading = false;
                onSubmit();
            }}
        >

            <Form.Field form={formInfo} name="images">
                <Form.Control let:attrs>
                    <Input type="file" {...attrs} class="border rounded w-full p-2" />
                </Form.Control>
                <Form.FieldErrors />
            </Form.Field>

            <Form.Button class="mt-6 w-full bg-blue-600 text-white p-2 rounded" disabled={isLoading}>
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
