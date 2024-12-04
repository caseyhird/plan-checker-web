<script lang="ts">
    import Ellipsis from "lucide-svelte/icons/ellipsis";
    import { Button } from "$lib/components/ui/button/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";
    import { Separator } from "$lib/components/ui/separator/index.js";
    import type { PageData } from "./$types.js";
    import { goto } from "$app/navigation";

    export let data: PageData;

    async function deleteConversation(id: string) {
        await fetch(`/chat/${id}`, { method: "DELETE" });
        data.conversations = data.conversations.filter(
            (conversation) => conversation.id !== id,
        );
    }
</script>

<nav class="gap-1 p-2">
    <h2 class="text-lg font-semibold">Previous Conversations</h2>
    <Separator />
    {#each data.conversations as conversation}
        {@const isSelected = data.selectedConversationID === conversation.id}
        <div class="flex space-x-2 mt-2">
            <Tooltip.Root>
                <Tooltip.Trigger asChild>
                    <Button
                        variant="ghost"
                        class="bg-muted {isSelected
                            ? 'bg-gray-300'
                            : ''} hover:bg-gray-300 rounded-lg text-left truncate flex-grow"
                        aria-label={conversation.title ?? "Untitled"}
                        on:click={() => {
                            goto(`/chat/${conversation.id}`);
                        }}
                    >
                        <span class="truncate">
                            {conversation.title ?? "Untitled"}
                        </span>
                    </Button>
                </Tooltip.Trigger>
                <Tooltip.Content side="right" sideOffset={5}>
                    {conversation.title ?? "Untitled"}
                </Tooltip.Content>
            </Tooltip.Root>

            <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild let:builder>
                    <Button
                        builders={[builder]}
                        variant="ghost"
                        class="p-2 rounded-full hover:bg-gray-300"
                        aria-label="Options"
                        size="icon"
                    >
                        <Ellipsis class="size-5" />
                    </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                    <DropdownMenu.Item
                        on:click={() => deleteConversation(conversation.id)}
                        >Delete</DropdownMenu.Item
                    >
                </DropdownMenu.Content>
            </DropdownMenu.Root>
        </div>
    {/each}
</nav>
