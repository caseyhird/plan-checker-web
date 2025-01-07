<script>
    import "../app.css";
</script>

<!-- 
    A subtle gradient from your brand color to a slightly lighter version 
    so that it doesn’t overwhelm content. You can always tweak the intensity.
  -->
<div
    class="min-h-screen w-full flex flex-col
              bg-gradient-to-tr from-primary/10 to-primary/30"
>
    <slot />
</div>
