<script lang="ts">
    import Package2 from "lucide-svelte/icons/package-2";
    import House from "lucide-svelte/icons/house";
    import ShoppingCart from "lucide-svelte/icons/shopping-cart";
    import Package from "lucide-svelte/icons/package";
    import UsersRound from "lucide-svelte/icons/users-round";
    import Rabbit from "lucide-svelte/icons/rabbit";
    import Settings from "lucide-svelte/icons/settings";
    import * as Tooltip from "$lib/components/ui/tooltip/index.js";
  
    const sidebarItems = [
      { href: "##", icon: House, label: "Dashboard" },
      { href: "##", icon: ShoppingCart, label: "Orders" },
      { href: "##", icon: Package, label: "Products" },
      { href: "##", icon: UsersRound, label: "Customers" },
      { href: "##", icon: Rabbit, label: "Analytics" },
      { href: "##", icon: Settings, label: "Settings" }
    ];
  </script>

<aside class="bg-background fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r sm:flex">
    <nav class="flex flex-col items-center gap-4 px-2 sm:py-5">
        <a href="##" class="bg-primary text-primary-foreground group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full text-lg font-semibold md:h-8 md:w-8 md:text-base">
        <Package2 class="h-4 w-4 transition-all group-hover:scale-110" />
        <span class="sr-only">Acme Inc</span>
        </a>
        {#each sidebarItems as { href, icon, label }}
        <Tooltip.Root>
            <Tooltip.Trigger asChild let:builder>
            <a href={href} class="text-muted-foreground hover:text-foreground flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8" use:builder.action {...builder}>
                <svelte:component this={icon} class="h-5 w-5" />
                <span class="sr-only">{label}</span>
            </a>
            </Tooltip.Trigger>
            <Tooltip.Content side="right">{label}</Tooltip.Content>
        </Tooltip.Root>
        {/each}
    </nav>
</aside>
  
  