<!-- display search bar in same format as the header -->
<!-- make it in the center of the page -->   
 <script lang="ts">
    import Search from "lucide-svelte/icons/search";
    import { Input } from "$lib/components/ui/input/index.js";
    import ChevronRight from "lucide-svelte/icons/chevron-right";
 </script>


    <div class="flex flex-col items-center justify-center w-full max-w-3xl mx-auto mt-12">
        <h2 class="text-2xl font-semibold mb-6">Search for the item you need help with</h2>
        <div class="relative w-full">
            <Search class="text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5" />          
            <Input 
                type="search" 
                placeholder="Find the answer..." 
                class="bg-background w-full rounded-lg pl-12 py-6 text-lg"
            />
        </div>
    </div>

    <!-- create some space -->
    <div class="h-16"></div>

    <!-- create 6 sections -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- billing section -->
        <div class="bg-background p-6 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <div class="flex items-center justify-center">
                <h3 class="text-lg font-semibold mb-4">Billing</h3>
            </div>          
        </div>      
        <!-- account section -->
        <div class="bg-background p-6 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer ">
            <div class="flex items-center justify-center">
                <h3 class="text-lg font-semibold mb-4">Account</h3>
            </div>          
        </div>
        <!-- shipping section -->
        <div class="bg-background p-6 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <div class="flex items-center justify-center">
                <h3 class="text-lg font-semibold mb-4">Technical Questions</h3>
            </div>          
        </div>
        <!-- returns section -->
        <div class="bg-background p-6 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <div class="flex items-center justify-center">
                <h3 class="text-lg font-semibold mb-4">Subscription</h3>
            </div>          
        </div>
        <!-- products section -->
        <div class="bg-background p-6 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <div class="flex items-center justify-center">
                <h3 class="text-lg font-semibold mb-4">Products</h3>
            </div>          
        </div>
        <!-- other section -->
        <div class="bg-background p-6 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <div class="flex items-center justify-center">
                <h3 class="text-lg font-semibold mb-4">Other</h3>
            </div>          
        </div>
    </div>


    
    <!-- to do: add search results -->
    <!-- add a list of results -->

    <!-- to do add a chatbot for customer support -->
   
