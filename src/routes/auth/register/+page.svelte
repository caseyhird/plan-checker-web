<script lang="ts">
    import { Button } from "$lib/components/ui/button/index.js";
    import * as Card from "$lib/components/ui/card/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import { page } from "$app/stores";
</script>

<Card.Root class="mx-auto max-w-sm mt-20">
    <Card.Header>
        <Card.Title class="text-xl">Sign Up</Card.Title>
        <Card.Description>
            Enter your information to create an account
        </Card.Description>
    </Card.Header>
    <Card.Content>
        <form method="POST">
            <div class="grid gap-4">
                <div class="grid grid-cols-2 gap-4">
                    <div class="grid gap-2">
                        <Label for="first-name">First name</Label>
                        <Input
                            id="first-name"
                            name="first_name"
                            placeholder="Max"
                            required
                        />
                    </div>
                    <div class="grid gap-2">
                        <Label for="last-name">Last name</Label>
                        <Input
                            id="last-name"
                            name="last_name"
                            placeholder="Robinson"
                            required
                        />
                    </div>
                </div>
                <div class="grid gap-2">
                    <Label for="email">Email</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                    />
                </div>
                <div class="grid gap-2">
                    <Label for="password">Password</Label>
                    <Input id="password" name="password" type="password" />
                </div>
                <Button type="submit" class="w-full">Create an account</Button>
            </div>
            <div class="mt-4 text-center text-sm">
                Already have an account?
                <a href="/auth/login" class="underline"> Sign in </a>
            </div>
            {#if $page.form?.error}
                <div class="text-red-500">{ $page.form.error }</div>
            {/if}
        </form>
    </Card.Content>
</Card.Root>
