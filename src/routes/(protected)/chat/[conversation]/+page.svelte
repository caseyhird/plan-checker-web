<script lang="ts">
    import type { PageData } from "./$types.js";

    export let data: PageData;
    $: sortedMessages = data.conversation.messages.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
</script>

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