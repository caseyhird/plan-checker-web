<script lang="ts">
    import { CodeType } from "./types.client.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";
    import { writable } from "svelte/store";

    import {
        Tabs,
        TabsList,
        TabsContent,
        TabsTrigger,
    } from "$lib/components/ui/tabs/index.js";
    import { ChevronDown, ChevronUp, MessageSquare } from "lucide-svelte";

    import { Send, Bot } from "lucide-svelte";

    export let checkedCodeTypes: Record<CodeType, boolean>;
    export let cheeseAnalysis2: any;

    enum Tab {
        Recommendations = "recommendations",
        Chat = "chat",
    }
    let tab = Tab.Chat;

    // Chat-related state
    let chatMessage = "";
    let chatHistory = writable<
        Array<{ type: "user" | "assistant"; message: string }>
    >([]);

    // Function to handle sending messages
    async function handleSendMessage() {
        if (!chatMessage.trim()) return;

        // Add user message to chat history
        chatHistory.update((history) => [
            ...history,
            { type: "user", message: chatMessage },
        ]);

        // Store the message and clear the input
        const userMessage = chatMessage;
        chatMessage = "";

        try {
            // Here you would typically make an API call to your backend
            // This is a placeholder response - replace with actual API call
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ message: userMessage }),
            });

            if (!response.ok) {
                throw new Error("Failed to get response");
            }

            const data = await response.json();

            // Add assistant's response to chat history
            chatHistory.update((history) => [
                ...history,
                { type: "assistant", message: data.response },
            ]);
        } catch (error) {
            // Add error message to chat history
            chatHistory.update((history) => [
                ...history,
                {
                    type: "assistant",
                    message:
                        "I apologize, but I'm having trouble responding right now. Please try again.",
                },
            ]);
        }
    }

    // Function to start a chat with recommendation details
    function startRecommendationChat(recommendation: any) {
        // Construct the chat prompt from recommendation details
        const chatPrompt = `
        Please provide some context for why you gave this recommendation for the provided plans.

        \`\`\`
        Code: ${recommendation.code} \n
        Summary: ${stripHtml(recommendation.summary)} \n
        Comment: ${recommendation.comment} \n
        Recommendation: ${recommendation.recommendation || 'No specific recommendation provided'}
        \`\`\`
        `.trim();

        // Set the chat message and send it
        chatMessage = chatPrompt;
        handleSendMessage();

        // Switch to the chat tab
        tab = Tab.Chat;
    }

    // Track expanded state for each code type
    let expandedCodeItems = Object.fromEntries(
        Object.values(CodeType).map((code) => [code, true]),
    ) as Record<CodeType, boolean>;

    // Toggle expansion state for an item
    function toggleItem(codeType: CodeType) {
        expandedCodeItems[codeType] = !expandedCodeItems[codeType];
        expandedCodeItems = expandedCodeItems; // trigger reactivity
    }

    // Toggle expansion state for an item
    function toggleRecommendation(rec: any) {
        // Create a new copy of the analysis
        cheeseAnalysis = {
            ...cheeseAnalysis,
            notUpToCode: cheeseAnalysis.notUpToCode.map((item: any) =>
                item === rec ? { ...item, isExpanded: !item.isExpanded } : item,
            ),
        };
    }

    // Strip HTML tags from a string
    function stripHtml(html: string) {
        return html.replace(/<[^>]*>?/g, "");
    }

    // Parse the analysis into separate arrays for "Not Up to Code" and "Up to Code"
    const cheeseParse = (analysis: any[]) => {
        // loop through json
        if (!analysis || analysis.length === 0) {
            return { notUpToCode: [], upToCode: [] };
        }
        const recommendations = analysis.map((item: any) => ({
            ...item,
            isExpanded: false,
        }));
        const notUpToCode = recommendations.filter(
            (item: any) => item.status === "FAIL" || item.status === "WARNING",
        );
        const upToCode = recommendations.filter(
            (item: any) => item.status === "PASS",
        );

        return { notUpToCode, upToCode };
    };

    let cheeseAnalysis: any = null;
    $: cheeseAnalysis = cheeseParse(cheeseAnalysis2);
</script>

<aside class="sidebar">
    <Tabs
        bind:value={tab}
        style="position: relative; height: 100%; width: 100%; overflow-y: scroll; padding: 0px; display: flex; flex-direction: column;"
    >
        <TabsList class="w-full mb-4">
            <TabsTrigger value="chat" class="flex-1">Chat</TabsTrigger>
            <TabsTrigger value="recommendations" class="flex-1"
                >Recommendations</TabsTrigger
            >
        </TabsList>

        {#if tab === Tab.Chat}
            <TabsContent
                value="chat"
                style="position: relative; height: 100%; width: 100%; overflow-y: scroll; flex-grow: 1; display: flex; flex-direction: column;"
            >
                <div class="flex-1 overflow-y-auto mb-4 space-y-4">
                    {#each $chatHistory.filter((chat) => true) as chat}
                        <div
                            class="flex {chat.type === 'user'
                                ? 'justify-end'
                                : 'justify-start'}"
                        >
                            <div
                                class="max-w-[80%] rounded-lg p-3 {chat.type ===
                                'user'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-100'}"
                            >
                                {chat.message}
                            </div>
                        </div>
                    {/each}
                </div>

                <div
                    class="border-t py-4 px-1 space-y-4 position-absolute bottom-0"
                >
                    <div class="flex items-center gap-2">
                        <input
                            type="text"
                            bind:value={chatMessage}
                            placeholder="Type your message..."
                            class="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            on:keydown={(e) =>
                                e.key === "Enter" && handleSendMessage()}
                        />
                        <div
                            class="bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <button
                                on:click={handleSendMessage}
                                style="width: 40px; height: 40px;"
                            >
                                <Send class="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div
                        class="flex items-center justify-center gap-2 text-gray-500"
                    >
                        <Bot class="w-5 h-5" />
                        <span class="text-sm">Powered by AI Assistant</span>
                    </div>
                </div>
            </TabsContent>
        {/if}

        {#if tab === Tab.Recommendations}
            <TabsContent
                value="recommendations"
                style="position: relative; height: 100%; width: 100%; overflow-y: scroll; flex-grow: 1;"
            >
                <div class="space-y-2">
                    {#each Object.values(CodeType) as code (code)}
                        <div class="border border-gray-200 rounded-lg bg-white">
                            <button
                                on:click={() => toggleItem(code)}
                                class="w-full flex items-center justify-between p-4 hover:bg-gray-50"
                            >
                                <div class="flex items-center gap-3 w-full">
                                    <Checkbox
                                        id={code}
                                        bind:checked={checkedCodeTypes[code]}
                                    />
                                    <label for={code} class="flex-1"
                                        >{code}</label
                                    >
                                </div>
                                {#if !expandedCodeItems[code] && checkedCodeTypes[code]}
                                    <ChevronDown
                                        class="w-4 h-4 text-gray-500 transition-transform duration-200 {expandedCodeItems[
                                            code
                                        ]
                                            ? 'rotate-180'
                                            : ''}"
                                    />
                                {:else if checkedCodeTypes[code]}
                                    <ChevronUp
                                        class="w-4 h-4 text-gray-500 transition-transform duration-200 {!expandedCodeItems[
                                            code
                                        ]
                                            ? 'rotate-180'
                                            : ''}"
                                    />
                                {/if}
                            </button>

                            {#if expandedCodeItems[code] && checkedCodeTypes[code]}
                                <div
                                    class="border border-gray-200 rounded-lg bg-white"
                                >
                                    {#each cheeseAnalysis.notUpToCode as recommendation}
                                        <div 
                                            class="recommendation-item relative w-full flex items-center justify-between p-4 hover:bg-gray-50"
                                        >
                                            <button
                                                on:click={() =>
                                                    toggleRecommendation(
                                                        recommendation,
                                                    )}
                                                class="flex-1 text-left flex items-center justify-between w-full"
                                            >
                                                <span>
                                                    {recommendation.code}:
                                                    {stripHtml(recommendation.summary)}
                                                </span>
                                                {#if !recommendation.isExpanded}
                                                    <ChevronDown
                                                        class="w-4 h-4 text-gray-500 transition-transform duration-200 {recommendation.isExpanded
                                                            ? 'rotate-180'
                                                            : ''}"
                                                    />
                                                {:else}
                                                    <ChevronUp
                                                        class="w-4 h-4 text-gray-500 transition-transform duration-200 {!recommendation.isExpanded
                                                            ? 'rotate-180'
                                                            : ''}"
                                                    />
                                                {/if}
                                            </button>

                                            <div 
                                                class="recommendation-chat-button absolute right-0 top-1/2 transform -translate-y-1/2 mr-12 opacity-0 transition-opacity duration-200"
                                            >
                                                <button
                                                    on:click={() => startRecommendationChat(recommendation)}
                                                    class="flex items-center gap-1 bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                                >
                                                    <MessageSquare class="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {#if recommendation.isExpanded}
                                            <div class="p-4 pt-0">
                                                <p>
                                                    <b>Comment:</b>
                                                    {recommendation["comment"]}
                                                </p>
                                                {#if recommendation["recommendation"]}
                                                    <p>
                                                        <b>Recommendation:</b>
                                                        {recommendation[
                                                            "recommendation"
                                                        ]}
                                                    </p>
                                                {/if}
                                            </div>
                                        {/if}
                                    {/each}
                                </div>
                            {/if}
                        </div>
                    {/each}
                </div>
            </TabsContent>
        {/if}
    </Tabs>
</aside>


<style>
    .sidebar {
        position: absolute;
        top: 0;
        left: 0;
        width: 25vw;
        height: 100%;
        background-color: #f5f5f5;
        padding: 1rem;
        flex: 0 0 250px;
        border-right: 10px solid #f5f5f5;
        overflow-y: auto;
        z-index: 10;
        transition: margin-left 0.3s ease;
    }

    .recommendation-item:hover .recommendation-chat-button {
        opacity: 1;
    }

    button {
        width: 100%;
        text-align: left;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 0.25rem;
        transition: background-color 0.2s;
    }

    button:hover {
        background-color: #e0e0e0;
    }
</style>
