<script lang="ts">
    import { Button } from "$lib/components/ui/button/index.js";
    import * as Card from "$lib/components/ui/card/index.js";

    const isDev = import.meta.env.VITE_MODE === "development";

    // TODO: make this actually look good
</script>

<Card.Root class="mx-auto max-w-sm mt-20">
    <Card.Header>
        <Card.Title class="text-2xl">Login or Signup</Card.Title>
        <Card.Description>Login to an existing account or signup below</Card.Description>
    </Card.Header>
    <Card.Content>
        <div class="grid gap-4">
            <Button href="/auth/login">Login</Button>
            <Button href="/auth/register">Signup</Button>
            {#if isDev && false}
                <form action="?/devLogin" method="POST">
                    <Button type="submit">Dev login</Button>
                </form>
            {/if}
        </div>
    </Card.Content>
</Card.Root>
