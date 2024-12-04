<script lang="ts">
    import MessageInputBox from "./MessageInputBox.svelte";
</script>

<!-- center vertically relative to its parent -->
<div class="flex items-center justify-center flex-grow w-full">
    <MessageInputBox action="?/startConversation" method="POST" />
</div>
