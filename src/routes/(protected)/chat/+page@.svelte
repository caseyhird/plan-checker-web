<script lang="ts">
    import { Input } from "$lib/components/ui/input/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";
    import CircleHelp from "lucide-svelte/icons/circle-help";
    import CornerDownLeft from "lucide-svelte/icons/corner-down-left";
    import * as Card from "$lib/components/ui/card/index.js";
    import SquarePlus from "lucide-svelte/icons/square-plus";
    import ProfileIcon from "$lib/components/profile/profile-icon.svelte";
    import type { PageData } from "./$types.js";
    import { goto } from "$app/navigation";
    import ConversationsSidebar from "./ConversationsSidebar.svelte";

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
        <div class="flex-grow overflow-scroll">
            <ConversationsSidebar bind:data />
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
        <div class="flex flex-col items-center justify-center flex-grow">
            <div class="w-full p-8">
                <Card.Root>
                    <Card.Header>
                        <Card.Title>New Project</Card.Title>
                        <Card.Description
                            >Tell us about your project and let our agent handle
                            the rest!</Card.Description
                        >
                    </Card.Header>
                    <Card.Content>
                        <form action="?/startConversation" method="POST">
                            <Label for="address"
                                >Step (1) Provide the project <b>Address</b
                                ></Label
                            >
                            <Input
                                id="address"
                                name="address"
                                type="address"
                                placeholder="49 South Van Ness..."
                            />
                            <div class="pt-4">
                                <Label for="description"
                                    >Step (2) Provide any other relevant project
                                    information, including a <b>description</b>,
                                    <b>waivers</b>, etc.</Label
                                >
                                <Textarea
                                    id="description"
                                    name="description"
                                    placeholder="Project information here..."
                                    class="min-h-12 resize-none border-r shadow-none focus-visible:ring-0"
                                />
                            </div>
                            <div class="pt-4">
                                <Label for="message"
                                    >Step (3) Start your <b>Conversation</b
                                    ></Label
                                >
                                <Textarea
                                    id="message"
                                    name="message"
                                    placeholder="Type your question here..."
                                    class="min-h-12 resize-none border-r shadow-none focus-visible:ring-0"
                                />
                                <div class="flex items-center pt-2">
                                    <Tooltip.Root>
                                        <Tooltip.Trigger asChild let:builder>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                builders={[builder]}
                                            >
                                                <CircleHelp class="size-4" />
                                                <span class="sr-only">Help</span
                                                >
                                            </Button>
                                        </Tooltip.Trigger>
                                        <Tooltip.Content side="top"
                                            >Help</Tooltip.Content
                                        >
                                    </Tooltip.Root>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        class="ml-auto gap-1.5"
                                    >
                                        Send Message
                                        <CornerDownLeft class="size-3.5" />
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </Card.Content>
                </Card.Root>
            </div>
        </div>
    </div>
</div>
