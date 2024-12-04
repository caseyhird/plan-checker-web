<script lang="ts">
    import type { PageData } from "./$types.js";
    import { Button } from "$lib/components/ui/button/index.js";
    import { Textarea } from "$lib/components/ui/textarea/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";

    import CircleHelp from "lucide-svelte/icons/circle-help";
    import CornerDownLeft from "lucide-svelte/icons/corner-down-left";

    import MessageInputBox from "../MessageInputBox.svelte";

    export let data: PageData;

    let message = ("");

    async function sendMessage() {
        console.log("Sending message", message);
    }

    $: sortedMessages = data.conversation.messages.sort(
        (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
</script>

<div class="flex-1 overflow-auto p-4">
    <div>
        <div class="flex-1 overflow-y-auto mb-4 space-y-4">
            {#each sortedMessages as message}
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

<MessageInputBox action="?/sendMessage" method="POST" />