<script lang="ts">
    export let open: boolean;
    export let onClose;
    
    const handleClickOutside = (event: MouseEvent) => {
      if ((event.target as HTMLElement).id === 'modal-overlay') {
        onClose();
      }
    };

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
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
      <div class="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full relative">
        <button
          class="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          on:click={onClose}
        >
          &times;
        </button>
        <slot></slot>
      </div>
    </div>
  {/if}
