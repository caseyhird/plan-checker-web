<script lang="ts">
    import { CodeType } from "./types.client.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";

    import type { TextAnnotation } from "./types.client.js";
    import {
        Tabs,
        TabsList,
        TabsContent,
        TabsTrigger,
    } from "$lib/components/ui/tabs/index.js";
    import { ChevronDown, ChevronUp } from "lucide-svelte";

    export let annotations: TextAnnotation[] = [];
    export let checkedCodeTypes: Record<CodeType, boolean>;
    export let cheeseAnalysis2: any;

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
    <Tabs value="annotations" class="w-full">
        <TabsList class="w-full mb-4">
            <TabsTrigger value="annotations" class="flex-1">
                Annotations
            </TabsTrigger>
            <TabsTrigger value="recommendations" class="flex-1">
                Recommendations
            </TabsTrigger>
        </TabsList>

        <TabsContent value="annotations" class="mt-0">
            <div class="space-y-2">
                {#each Object.values(CodeType) as code (code)}
                    <div class="border border-gray-200 rounded-lg bg-white">
                        <!-- Accordion Header -->
                        <button
                            on:click={() => toggleItem(code)}
                            class="w-full flex items-center justify-between p-4 hover:bg-gray-50"
                        >
                            <div class="flex items-center gap-3 w-full">
                                <Checkbox
                                    id={code}
                                    bind:checked={checkedCodeTypes[code]}
                                />
                                <label for={code} class="flex-1">{code}</label>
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

                        <!-- Accordion Content -->
                        {#if expandedCodeItems[code] && checkedCodeTypes[code]}
                            <div
                                class="border border-gray-200 rounded-lg bg-white"
                            >
                                <ul class="space-y-2">
                                    {#each annotations.filter((a) => a.code === code) as annotation (annotation.id)}
                                        <li
                                            class="text-sm text-gray-600 bg-gray-50 p-3 rounded-md"
                                        >
                                            {annotation.author}: {stripHtml(
                                                annotation.text,
                                            )}
                                        </li>
                                    {/each}
                                </ul>
                            </div>
                        {/if}
                    </div>
                {/each}
            </div>
        </TabsContent>

        <TabsContent value="recommendations" class="mt-0">
            <div class="space-y-2">
                <!-- Code Type Tabs -->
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
                                <label for={code} class="flex-1">{code}</label>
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

                        <!-- Recommendations -->
                        {#if expandedCodeItems[code] && checkedCodeTypes[code]}
                            <div
                                class="border border-gray-200 rounded-lg bg-white"
                            >
                                {#each cheeseAnalysis.notUpToCode as recommendation}
                                    <button
                                        on:click={() =>
                                            toggleRecommendation(
                                                recommendation,
                                            )}
                                        class="w-full flex items-center justify-between p-4 hover:bg-gray-50"
                                    >
                                        {recommendation.code}:
                                        {stripHtml(recommendation.summary)}
                                        {#if !recommendation.isExpanded && checkedCodeTypes[code]}
                                            <ChevronDown
                                                class="w-4 h-4 text-gray-500 transition-transform duration-200 {recommendation.isExpanded
                                                    ? 'rotate-180'
                                                    : ''}"
                                            />
                                        {:else if checkedCodeTypes[code]}
                                            <ChevronUp
                                                class="w-4 h-4 text-gray-500 transition-transform duration-200 {!recommendation.isExpanded
                                                    ? 'rotate-180'
                                                    : ''}"
                                            />
                                            <ChevronUp
                                                class="w-4 h-4 text-gray-500 transition-transform duration-200 {!expandedCodeItems[
                                                    code
                                                ]
                                                    ? 'rotate-180'
                                                    : ''}"
                                            />
                                        {/if}
                                    </button>

                                    {#if recommendation.isExpanded && checkedCodeTypes[code]}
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
    </Tabs>
</aside>

<style>
    .sidebar {
        position: absolute;
        top: 0;
        left: 0;
        width: 25%;
        height: 100%;
        background-color: #f5f5f5;
        padding: 1rem;
        flex: 0 0 250px;
        border-right: 10px solid #f5f5f5;
        overflow-y: auto;
        z-index: 10;
        transition: margin-left 0.3s ease;
        height: 100%;
    }

    ul {
        list-style-type: none;
        padding: 0;
        margin: 0;
    }

    li {
        margin-bottom: 0.5rem;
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
