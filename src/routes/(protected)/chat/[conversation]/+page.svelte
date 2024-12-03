<script lang="ts">
    // Get contents for this conversation

    const dummyConversation = {
        id: 1,
        title: "Conversation 1",
    };

    const dummyMessages = [
        { createdAt: 1, content: "Hello, how are you?", role: "user" },
        { createdAt: 2, content: "I'm fine, thank you!", role: "assistant" },
    ];
    $: sortedMessages = dummyMessages.sort((a, b) => a.createdAt - b.createdAt);
</script>

<div>
    <div class="flex-1 overflow-y-auto mb-4 space-y-4">
        {#each sortedMessages as message}
            <div
                class="flex {message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'}"
            >
                <div
                    class="max-w-[80%] rounded-lg p-3 {message.role ===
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