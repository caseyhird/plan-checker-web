<script lang="ts">  
    import * as Form from "$lib/components/ui/form/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import { Input } from "$lib/components/ui/input/index.js";

    // TODO: fix with type generics
    export let formInfo: any;
    export let formArray: string[];
    export let name: string;
    export let label: string;
    export let placeholder: string;
    export let addButtonLabel: string;
</script>

<Form.Field form={formInfo} name={name}>
    <Form.Control let:attrs>
        <Form.Label>{label}</Form.Label>
        <div class="space-y-2">
            {#each formArray || [] as _, index}
                <div class="flex items-center space-x-2">
                    <Input
                        {...attrs}
                        bind:value={formArray[index]}
                        class="border rounded w-full p-2"
                        placeholder={placeholder}
                    />
                    <Button 
                        type="button" 
                        variant="outline" 
                        size="icon" 
                        on:click={() => {
                            formArray = formArray 
                                ? formArray.filter((_, i) => i !== index) 
                                : []
                        }}
                    >
                        ✕
                    </Button>
                </div>
            {/each}
            <Button 
                type="button" 
                variant="outline" 
                on:click={() => {
                    formArray = [...(formArray || []), '']
                }}
            >
                {addButtonLabel}
            </Button>
        </div>
    </Form.Control>
    <Form.FieldErrors />
</Form.Field>