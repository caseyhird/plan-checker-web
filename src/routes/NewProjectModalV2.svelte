<script lang="ts">
    import { Label, Input, Button, Modal, Textarea, Fileupload, Listgroup, ListgroupItem } from "flowbite-svelte";
    
    export let onClose: () => void;

    let files: FileList;
    $: fileArray = files ? Array.from(files) : [];
    $: previewUrls = fileArray.map(file => ({
        name: file.name,
        url: URL.createObjectURL(file)
    }));

    const handleSubmit = () => {
      alert("Form submitted.");
    };

    function handleClose() {
        onClose();
    }

    // TODO: add validation logic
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

<Modal 
    title="New Project" 
    open={true} 
    autoclose={false}
    outsideclose
    on:close={handleClose}
    class="w-full sm:max-w-lg p-4 top-50"
>
    <form on:submit|preventDefault={handleSubmit} class="space-y-4">
        <div>
            <Label for="name" class="mb-2">Name</Label>
            <Input type="text" id="name" placeholder="My new project" required class="p-2" />
        </div>
        <div>
            <Label for="brand" class="mb-2">Description</Label>
            <!-- TODO: get padding to actually work -->
            <Textarea id="brand" placeholder="A really cool project" required rows={4} class="mb-4 p-2" />
        </div>
        <div>
            <Label class="pb-2" for="multiple_files">Upload multiple files</Label>
            <!-- TODO: fix typescript issues -->
            <Fileupload id="multiple_files" multiple bind:files />
            <Listgroup items={files} let:item class="mt-2">
                {#if item}
                    <!-- TODO: make this a thumbnail -->
                    {item.name}
                {:else}
                    <ListgroupItem>No files</ListgroupItem>
                {/if}
            </Listgroup>
        </div>
        <Button 
        type="submit" 
        class="sm:w-32 mx-auto bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex justify-center 
            items-center gap-2 disabled:bg-blue-300"
        disabled={false}
        >            
            Submit
        </Button>
    </form>
</Modal>