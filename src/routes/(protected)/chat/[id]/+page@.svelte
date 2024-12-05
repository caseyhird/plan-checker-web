<script lang="ts">
    import type { PageData } from "./$types.js";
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
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";

    import CircleHelp from "lucide-svelte/icons/circle-help";
    import CornerDownLeft from "lucide-svelte/icons/corner-down-left";
    import { onMount, tick } from "svelte";

    let { data } = $props<{ data: PageData }>();

    type ConversationType = PageData["conversations"][number];
    type MessageType = {
        type: string;
        content: string;
    };

    let messages = $state<MessageType[]>(data.conversation.messages);
    let messageContent = $state<string>("");
    let isResponding = $state<boolean>(false);
    let streamResponse = $state<string>("");
    let messagesContainer = $state<HTMLDivElement>();

    $effect(() => {
        // Reset messages whenever the data changes
        messages = data.conversation.messages;
        // Use nextTick to ensure DOM has updated
        tick().then(() => {
            if (messagesContainer) {
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        });
    });

    async function* mockStreamEndpoint(messages: MessageType[]) {
        const lastMessage = messages[messages.length - 1];
        for (let i = 0; i < 3; i++) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            yield "Response " + i + " to " + lastMessage.content;
        }
    }

    async function mockStreamResponse(
        messages: MessageType[],
    ): Promise<Response> {
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                for await (const chunk of mockStreamEndpoint(messages)) {
                    controller.enqueue(encoder.encode(chunk));
                }
                controller.close();
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain",
            },
            status: 200,
        });
    }

    async function realStreamResponse(
        messages: MessageType[],
    ): Promise<Response> {
        const baseMLUrl =
            import.meta.env.VITE_ML_API_USE_LOCAL === "true"
                ? import.meta.env.VITE_LOCAL_ML_API_URL
                : import.meta.env.VITE_ML_API_URL;
        const streamUrl =
            baseMLUrl + "/" + import.meta.env.VITE_ML_API_STREAM_CHAT_ENDPOINT;

        return await fetch(streamUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ messages }),
        });
    }

    async function saveMessage(message: MessageType) {
        // on client
        messages = [...messages, message];

        // on server TODO: setup better state management
        await fetch(`/chat/${data.selectedConversationID}/api/saveMessage`, {
            method: "POST",
            body: JSON.stringify(message),
        });

        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    async function getStreamResponse() {
        isResponding = true;
        // Send message to agent and stream response
        try {
            const useMLAPI = import.meta.env.VITE_ML_API_USE_API === "true";
            let response: Response;
            if (!useMLAPI) {
                response = await mockStreamResponse(messages);
            } else {
                response = await realStreamResponse(messages);
            }

            const reader = response.body?.getReader();
            if (!reader) {
                throw new Error("No reader found");
            }
            const decoder = new TextDecoder();
            let done = false;

            while (!done) {
                const { value, done: streamDone } = await reader.read();
                done = streamDone;
                if (value) {
                    streamResponse = streamResponse + decoder.decode(value);
                    if (messagesContainer) {
                        messagesContainer.scrollTop =
                            messagesContainer.scrollHeight;
                    }
                }
            }
        } catch (error) {
            console.error("Error streaming response:", error);
        } finally {
            isResponding = false;
            if (streamResponse !== "") {
                const responseMessage = { type: "ai", content: streamResponse };
                streamResponse = "";
                await saveMessage(responseMessage);
            }
        }
    }

    async function handleSubmit() {
        const messageContentInput = messageContent.trim();
        if (messageContentInput === "") {
            return;
        }
        // Save message to client then to database
        await saveMessage({ type: "user", content: messageContentInput });
        messageContent = "";

        await getStreamResponse();
    }

    onMount(async () => {
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        // If latest message is from user, this conversation was just started
        // In this case send the message to the agent
        // This is meant for when a conversation is first started
        if (messages[messages.length - 1].type === "user") {
            await getStreamResponse();
        }
    });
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
        <div class="h-1/4 overflow-scroll border-gray-300">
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
                          (conversation: ConversationType) =>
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
        <div
            bind:this={messagesContainer}
            class="flex-1 overflow-scroll scroll-behavior-smooth p-4"
        >
            <div>
                <div class="flex-1 overflow-y-auto mb-4 space-y-4">
                    {#each messages as message}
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
                    {#if isResponding}
                        <div class="flex justify-start">
                            <div class="max-w-[80%] rounded-lg p-3 bg-gray-100">
                                {#if streamResponse !== ""}
                                    {streamResponse}
                                {:else}
                                    ...
                                {/if}
                            </div>
                        </div>
                    {/if}
                </div>
            </div>
        </div>

        <div class="border-t py-4 px-1 space-y-4 position-absolute bottom-0">
            <main class="overflow-auto p-4 w-full">
                <div
                    class="bg-background focus-within:ring-ring relative overflow-hidden rounded-lg border focus-within:ring-1"
                >
                    <Label for="message" class="sr-only">Message</Label>
                    <Textarea
                        id="message"
                        name="message"
                        placeholder="Type your message here..."
                        class="min-h-12 resize-none border-0 m-2 shadow-none focus-visible:ring-0"
                        bind:value={messageContent}
                        on:keydown={async (e: KeyboardEvent) => {
                            // Check if the pressed key is Enter and not the Shift key
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault(); // Prevent default Enter key behavior
                                await handleSubmit(); // Call your submit function
                            }
                        }}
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
                        <Button
                            onclick={handleSubmit}
                            type="submit"
                            size="sm"
                            class="ml-auto gap-1.5"
                        >
                            Send Message
                            <CornerDownLeft class="size-3.5" />
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    </div>
</div>
