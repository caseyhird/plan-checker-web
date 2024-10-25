<script lang="ts">
    import * as Card from "$lib/components/ui/card/index.js";
    import * as Accordion from "$lib/components/ui/accordion/index.js";

  export let codeResults: any;
  export let title: string;
  export let prefix: string;
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>{title}</Card.Title>
    </Card.Header>
    <Card.Content>
        <Accordion.Root>
        {#each codeResults as item, index}
        <Accordion.Item value={`up-to-code-${index}`}>
            <Accordion.Trigger>
            {prefix + " " + item["code"] + " " + (item["summary"] ? `- ${item["summary"]}` : '')}
            </Accordion.Trigger>
            <Accordion.Content>
            <p><b>Comment:</b> {item["comment"]}</p>
            {#if item["recommendation"]}
                <p><b>Recommendation:</b> {item["recommendation"]}</p>
            {/if}
            </Accordion.Content>
        </Accordion.Item>
        {/each}
        </Accordion.Root>
    </Card.Content>
</Card.Root>