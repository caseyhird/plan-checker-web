<script lang="ts">
    import SquarePlus from "lucide-svelte/icons/square-plus";
    import Turtle from "lucide-svelte/icons/turtle";
    import CircleHelp from "lucide-svelte/icons/circle-help";
    import CornerDownLeft from "lucide-svelte/icons/corner-down-left";
    import Ellipsis from "lucide-svelte/icons/ellipsis";

    import { Button } from "$lib/components/ui/button/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import * as Select from "$lib/components/ui/select/index.js";
    import ProfileIcon from "$lib/components/profile/profile-icon.svelte";
    import type { LayoutData } from "./$types.js";
    import { goto } from "$app/navigation";

    export let data: LayoutData;

    async function createNewConversation() {
        const response = await fetch(`/chat/create`, { method: "POST" });
        const responseData = await response.json();
        goto(`/chat/${responseData.id}`);
    }

    async function deleteConversation(id: string) {
        await fetch(`/chat/${id}`, { method: "DELETE" });
        data.conversations = data.conversations.filter(
            (conversation) => conversation.id !== id,
        );
    }
</script>

<div class="grid h-screen w-full grid-cols-[25%_75%]">
    <aside class="h-full border-r p-1">
        <div class="border-0">
            <Button
                on:click={createNewConversation}
                class="m-2"
                variant="outline"
                size="icon"
                aria-label="Home"
            >
                <SquarePlus class="size-5" />
            </Button>
        </div>
        <nav class="grid gap-1 p-2">
            {#each data.conversations as conversation}
                {@const isSelected = data.selectedConversationID === conversation.id}
                <div class="flex items-center justify-between w-full space-x-2">
                    <Tooltip.Root>
                        <Tooltip.Trigger asChild>
                            <Button
                                variant="ghost"
                                class="bg-muted {isSelected ? 'bg-gray-300' : ''} hover:bg-gray-300 rounded-lg text-left truncate flex-grow"
                                aria-label={conversation.title ??
                                    "Untitled Conversation"}
                                on:click={() => {
                                    goto(`/chat/${conversation.id}`);
                                }}
                            >
                                {conversation.title ?? "Untitled Conversation"}
                            </Button>
                        </Tooltip.Trigger>
                        <Tooltip.Content side="right" sideOffset={5}>
                            {conversation.title ?? "Untitled Conversation"}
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
                                on:click={() =>
                                    deleteConversation(conversation.id)}
                                >Delete</DropdownMenu.Item
                            >
                        </DropdownMenu.Content>
                    </DropdownMenu.Root>
                </div>
            {/each}
        </nav>
        <div class="p-2 mt-12">
            <form class="grid w-full items-start gap-6">
                <fieldset class="grid gap-6 rounded-lg border p-4">
                    <legend class="-ml-1 px-1 text-sm font-medium">
                        Settings
                    </legend>
                    <div class="grid gap-3">
                        <Label for="address">Address</Label>
                        <Input
                            id="address"
                            type="address"
                            placeholder="49 South Van Ness..."
                        />
                    </div>
                    <div class="grid gap-3">
                        <Label for="model">Code types</Label>
                        <Select.Root>
                            <Select.Trigger
                                id="code-type"
                                class="items-start [&_[data-description]]:hidden"
                            >
                                <Select.Value placeholder="Choose code types" />
                            </Select.Trigger>
                            <Select.Content>
                                <Select.Item value="quantum">
                                    <div
                                        class="text-muted-foreground flex items-start gap-3"
                                    >
                                        <Turtle class="size-5" />
                                        <div class="grid gap-0.5">
                                            <p>
                                                Neural
                                                <span
                                                    class="text-foreground font-medium"
                                                >
                                                    Quantum
                                                </span>
                                            </p>
                                            <p class="text-xs" data-description>
                                                The most powerful model for
                                                complex computations.
                                            </p>
                                        </div>
                                    </div>
                                </Select.Item>
                            </Select.Content>
                        </Select.Root>
                    </div>
                </fieldset>
            </form>
        </div>
    </aside>
    <div class="flex flex-col">
        <header
            class="bg-background sticky top-0 z-10 flex h-[57px] items-center gap-1 border-b px-4"
        >
            <h1 class="text-xl font-semibold">
                {data.selectedConversationID
                    ? data.conversations.find(
                          (conversation) =>
                              conversation.id === data.selectedConversationID,
                      )?.title
                    : "New Conversation"}
            </h1>
            <div class="ml-auto gap-1.5 text-sm">
                <ProfileIcon name={"data.name"} />
            </div>
        </header>
        <div class="flex-1 overflow-auto p-4">
            <slot />
        </div>
        <main class="overflow-auto p-4">
            <div
                class="bg-muted/50 relative flex h-full min-h-[50vh] flex-col rounded-xl p-4 lg:col-span-2"
            >
                <div class="flex-1" />
                <form
                    class="bg-background focus-within:ring-ring relative overflow-hidden rounded-lg border focus-within:ring-1"
                >
                    <Label for="message" class="sr-only">Message</Label>
                    <Textarea
                        id="message"
                        placeholder="Type your message here..."
                        class="min-h-12 resize-none border-0 m-2 shadow-none focus-visible:ring-0"
                    />
                    <div class="flex items-center p-3 pt-0">
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild let:builder>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    builders={[builder]}
                                >
                                    <CircleHelp class="size-4" />
                                    <span class="sr-only">Help</span>
                                </Button>
                            </Tooltip.Trigger>
                            <Tooltip.Content side="top">Help</Tooltip.Content>
                        </Tooltip.Root>
                        <Button type="submit" size="sm" class="ml-auto gap-1.5">
                            Send Message
                            <CornerDownLeft class="size-3.5" />
                        </Button>
                    </div>
                </form>
            </div>
        </main>
    </div>
</div>
