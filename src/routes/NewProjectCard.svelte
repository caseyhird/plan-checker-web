<script lang="ts">
    import * as Card from "$lib/components/ui/card/index.js";
    import X from "lucide-svelte/icons/x";
    export let isOpen: boolean;
    export let onClose: () => void;

    const handleSubmit = (event: Event) => {
        event.preventDefault();
        // Handle form submission here
        onClose(); // Close modal after submission
    };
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
                    <form on:submit={handleSubmit}>
                        <div>
                            <label for="name">Project Name</label>
                            <input type="text" id="name" class="border p-2 rounded w-full" required />
                        </div>
                        <div>
                            <label for="description">Description</label>
                            <textarea id="description" class="border p-2 rounded w-full h-24" required></textarea>
                        </div>
                        <div class="flex justify-between mt-4">
                            <button type="button" on:click={onClose} class="text-red-500">Cancel</button>
                            <button type="submit" class="bg-blue-500 text-white p-2 rounded">Create</button>
                        </div>
                    </form>
                </Card.Content>
            </Card.Root>
        </div>
    </div>
{/if}

<style>
    /* Add styles for your modal if needed */
</style>
