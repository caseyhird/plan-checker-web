<script lang="ts">
  export let open: boolean;
  export let onClose;

  const handleClickOutside = (event: MouseEvent) => {
    if ((event.target as HTMLElement).id === "modal-overlay") {
      onClose();
    }
  };

  const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      onClose();
    }
  };
</script>

{#if open}
  <!-- svelte-ignore a11y-no-noninteractive-tabindex -->
  <!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
  <div
    id="modal-overlay"
    class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
    on:click={handleClickOutside}
    on:keydown={handleKeydown}
    role="dialog"
    aria-modal="true"
    tabindex="0"
  >
    <div
      class="bg-white rounded-lg shadow-lg max-w-lg w-full h-[80vh] overflow-y-auto relative flex flex-col"
    >
      <!-- Close Button -->
      <button
        class="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        on:click={onClose}
      >
        &times;
      </button>

      <!-- Top Slot (content anchored at the top) -->
      <div class="flex-shrink-0">
        <slot name="top"></slot>
      </div>

      <!-- Main Content Slot -->
      <div class="flex-grow overflow-auto flex">
        <slot></slot>
      </div>

      <!-- Bottom Slot (content anchored at the bottom) -->
      <div class="flex-shrink-0 mt-auto">
        <slot name="bottom"></slot>
      </div>
    </div>
  </div>
{/if}
