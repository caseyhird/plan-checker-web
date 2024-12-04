<script lang="ts">
    import type { PageData } from "./$types.js";
    import MessageInputBox from "../MessageInputBox.svelte";
    import { Button } from "$lib/components/ui/button/index.js";
    import SquarePlus from "lucide-svelte/icons/square-plus";
    import ProfileIcon from "$lib/components/profile/profile-icon.svelte";
    import { goto } from "$app/navigation";
    import ConversationsSidebar from "../ConversationsSidebar.svelte";
    import { Label } from "$lib/components/ui/label/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import * as Card from "$lib/components/ui/card/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";
    import { Separator } from "$lib/components/ui/separator/index.js";

    export let data: PageData;
</script>

<div class="grid h-screen w-full grid-cols-[25%_75%]">
    <div class="h-full min-h-full border-r p-1 flex flex-col">
        <div class="border-0">
            <Button
                on:click={() => goto("/chat")}
                class="m-2"
                variant="outline"
                size="icon"
                aria-label="Home"
            >
                <SquarePlus class="size-5" />
            </Button>
        </div>
        <div class="h-1/4 overflow-scroll  border-gray-300">
            <ConversationsSidebar bind:data />
        </div>
        <Separator />
        <div class="p-2 mt-2 mb-5 h-3/4 overflow-scroll">
            <Card.Root style="height: 100%;">
                <Card.Header>
                    <Card.Title>Project Information</Card.Title>
                </Card.Header>
                <Card.Content>
                    <Label for="address"><b>Address</b></Label>
                    <Input
                        id="address"
                        name="address"
                        type="address"
                        disabled
                        value={data.conversation.address}
                    />
                    <div class="pt-4">
                        <Label for="description"><b>Description</b></Label>
                        <Textarea
                            id="description"
                            name="description"
                            disabled
                            value={data.conversation.description}
                            class="min-h-12 resize-none border-r shadow-none focus-visible:ring-0"
                        />
                    </div>
                </Card.Content>
            </Card.Root>
        </div>
    </div>
    <div class="flex flex-col min-h-full">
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
                <ProfileIcon
                    name={(data.profile.firstName ?? "") +
                        " " +
                        (data.profile.lastName ?? "")}
                />
            </div>
        </header>
        <div class="flex-1 overflow-scroll p-4">
            <div>
                <div class="flex-1 overflow-y-auto mb-4 space-y-4">
                    {#each data.conversation.messages as message}
                        <div
                            class="flex {message.type === 'user'
                                ? 'justify-end'
                                : 'justify-start'}"
                        >
                            <div
                                class="max-w-[80%] rounded-lg p-3 {message.type ===
                                'user'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-100'}"
                            >
                                {message.content}
                            </div>
                        </div>
                    {/each}
                </div>
            </div>
        </div>

        <div class="border-t py-4 px-1 space-y-4 position-absolute bottom-0">
            <MessageInputBox action="?/sendMessage" method="POST" />
        </div>
    </div>
</div>
