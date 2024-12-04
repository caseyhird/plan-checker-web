<script lang="ts">
    import { Button } from "$lib/components/ui/button/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";

    import CircleHelp from "lucide-svelte/icons/circle-help";
    import CornerDownLeft from "lucide-svelte/icons/corner-down-left";

    export let action: string;
    export let method: string;
    
    let message = ("");
</script>

<main class="overflow-auto p-4">
    <div
        class="bg-muted/50 relative flex h-full min-h-[50vh] flex-col rounded-xl p-4 lg:col-span-2"
    >
        <div class="flex-1" />
        <form
            action={action}
            method={method}
            enctype="multipart/form-data"
            class="bg-background focus-within:ring-ring relative overflow-hidden rounded-lg border focus-within:ring-1"
        >
            <Label for="message" class="sr-only">Message</Label>
            <Textarea
                id="message"
                name="message"
                placeholder="Type your message here..."
                class="min-h-12 resize-none border-0 m-2 shadow-none focus-visible:ring-0"
                bind:value={message}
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