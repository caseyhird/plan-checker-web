<script lang="ts">
    import { CodeType } from "./types.client.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";
    import type { TextAnnotation } from "./types.client.js";

    export let annotations: TextAnnotation[] = [];
    export let checkedCodeTypes: Record<CodeType, boolean>;

    // Initialize showComments dictionary with false for each code type
    let showComments = Object.fromEntries(
        Object.values(CodeType).map((key) => [key, false]),
    );
</script>

<aside class="sidebar">
    <h2>Annotations</h2>
    {#each Object.values(CodeType) as code (code)}
        <label for={code}>{code}</label>
        <Checkbox id={code} bind:checked={checkedCodeTypes[code]}/>

        {#if checkedCodeTypes[code]}
            <button on:click={() => (showComments[code] = !showComments[code])}>
                {showComments[code] ? "Hide Comments" : "Show Comments"}
            </button>
        {/if}

        {#if showComments[code] && checkedCodeTypes[code]}
            <ul>
                {#each annotations.filter((a) => a.code === code) as annotation (annotation.id)}
                    <li>
                        <!-- TODO: display annotation text in same way it is displayed in the PDF viewer         -->
                        {annotation.text}
                    </li>
                {/each}
            </ul>
        {/if}

        <div>
            <hr class="divider" />
        </div>
    {/each}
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

    h2 {
        margin-top: 0;
        margin-bottom: 1rem;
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
