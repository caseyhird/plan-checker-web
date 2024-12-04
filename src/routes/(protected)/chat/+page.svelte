<script lang="ts">
    import { Input } from "$lib/components/ui/input/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import * as Select from "$lib/components/ui/select/index.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";
    import CircleHelp from "lucide-svelte/icons/circle-help";
    import CornerDownLeft from "lucide-svelte/icons/corner-down-left";
    import { MapPin } from "lucide-svelte";
    import * as Card from "$lib/components/ui/card/index.js";
</script>

<div class="flex flex-col items-center justify-center flex-grow">
    <div class="w-full p-8">
        <Card.Root>
            <Card.Header>
                <Card.Title>New Project</Card.Title>
                <Card.Description
                    >Tell us about your project and let our agent handle the
                    rest!</Card.Description
                >
            </Card.Header>
            <Card.Content>
                <form action="?/startConversation" method="POST">
                    <Label for="address"
                        >Step (1) Provide the project <b>Address</b></Label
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
                            class="min-h-12 resize-none border-0 m-2 shadow-none focus-visible:ring-0"
                        />
                    </div>
                    <div class="pt-4">
                        <Label for="message"
                            >Step (3) Ask your <b>Question</b></Label
                        >
                        <Textarea
                            id="message"
                            name="message"
                            placeholder="Type your question here..."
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
