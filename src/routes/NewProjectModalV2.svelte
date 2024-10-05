<script lang="ts">
    import { Label, Input, Button, Modal, Textarea, Select } from "flowbite-svelte";
    export let isOpen = false;
    export let onClose: () => void;
    export let data;
    const handleSubmit = () => {
      alert("Form submitted.");
    };
    let selected;
    let countries = [
      { value: "tv", name: "TV/Monitors" },
      { value: "pc", name: "PC" },
      { value: "phone", name: "Phones" }
    ];

    function handleClose() {
        isOpen = false;
        onClose();
    }
</script>

<style>
    /* Override the default modal background */
    :global(.modal-backdrop) {
        background-color: rgba(0, 0, 0, 0.5) !important;
    }

    /* Ensure the modal content is above the semi-transparent backdrop */
    :global(.modal-content) {
        z-index: 51 !important;
    }
</style>

<div class="fixed inset-0 flex h-screen items-center justify-center bg-black bg-opacity-50">
    <Modal 
        title="Add Product" 
        bind:open={isOpen} 
        autoclose={false}
        outsideclose
        on:close={handleClose}
        class="w-full sm:max-w-lg"
    >
        <form on:submit|preventDefault={handleSubmit} class="space-y-4">
            <div class="grid gap-4 mb-4 sm:grid-cols-2">
                <div>
                    <Label for="name" class="mb-2">Name</Label>
                    <Input type="text" id="name" placeholder="Type product name" required />
                </div>
                <div>
                    <Label for="brand" class="mb-2">Brand</Label>
                    <Input type="text" id="brand" placeholder="Product brand" required />
                </div>
                <div>
                    <Label for="price" class="mb-2">Price</Label>
                    <Input type="text" id="price" placeholder="$29999" required />
                </div>
                <div>
                    <Label>Category</Label>
                    <Select class="mt-2" items={countries} bind:value={selected} required />
                </div>
                <div class="sm:col-span-2">
                    <Label for="description" class="mb-2">Description</Label>
                    <Textarea id="description" placeholder="Your description here" rows="4" name="description" required />
                </div>
            </div>
            <Button type="submit" class="w-full sm:w-52 mx-auto">
                <svg class="mr-1 -ml-1 w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
                </svg>
                Add new product
            </Button>
        </form>
    </Modal>
</div>