<script lang="ts">
    import * as Select from "$lib/components/ui/select";

    export let columnName: string;
    export let options: Array<string>;
    export let defaultValues: Array<string>;

    // TODO: make multi-select and use for filtering in CheckListTable.svelte
</script>

<Select.Root>
    <Select.Trigger class="w-[180px]" multiple>
        <Select.Value placeholder="Theme" />
    </Select.Trigger>
    <Select.Content>
        <Select.Item value="light">Light</Select.Item>
        <Select.Item value="dark">Dark</Select.Item>
        <Select.Item value="system">System</Select.Item>
    </Select.Content>
</Select.Root>
