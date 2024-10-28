<script lang="ts">
    import { X } from "lucide-svelte";
    import { type TextAnnotation, AnnotationState } from "./types.client.js";
   
    /*
        TODO:
            - handle bug with resizing right after creating a textbox
                bottom-left acts weird, moving the box. bottom-right has a lag before it starts resizing.
            - handle selection, state changes with multiple textboxes
            - handle resizing when inputting
            - handle text formatting (e.g. responding to box size) when saving to pdf
    */

    export let data: TextAnnotation;
    export let onDelete: (id: string) => void;

    let mouseDown: { x: number, y: number } = { x: data.x, y: data.y };
    let isDragging = false;
    let isResizing = false;
    let resizeHandle: ResizeHandle | null = null;
    const DRAG_THRESHOLD = 5;

    enum ResizeHandle {
        TopLeft = 'top-left',
        BottomLeft = 'bottom-left',
        BottomRight = 'bottom-right'
    }

    const handleMouseOver = () => {
        if (data.state === AnnotationState.Passive) data.state = AnnotationState.Focused;
    };
    
    const handleMouseOut = () => {
        if (data.state === AnnotationState.Focused) data.state = AnnotationState.Passive;
    };

    const handleMouseDown = (event: MouseEvent) => {
        console.log('mousedown', data.state);
        mouseDown = { x: event.clientX, y: event.clientY };
        document.addEventListener('mousemove', handleMove);
    };

    const handleResizeMouseDown = (event: MouseEvent, handle: ResizeHandle) => {
        console.log('resize', handle);

        isResizing = true;
        resizeHandle = handle;
        data.state = AnnotationState.Resizing;

        document.addEventListener('mousemove', handleResize);
        document.addEventListener('mouseup', handleResizeMouseUp);

        event.stopPropagation();
        event.preventDefault();
    };

    const handleMouseUp = (event: MouseEvent) => {
        console.log('mouseup', data.state);
        switch (data.state) {
            case AnnotationState.Passive:
                // Shouldn't be possible -- mouseover sets to focused
                break;
            case AnnotationState.Focused:
                data.state = AnnotationState.Selected;
                break;
            case AnnotationState.Selected:
                data.state = AnnotationState.Editing;
                break;
            case AnnotationState.Editing:
                // Should just continue editing
                break;
            case AnnotationState.Moving:
                data.state = AnnotationState.Selected;
                isDragging = false;
                break;
        }
        document.removeEventListener('mousemove', handleMove);
    };

    function handleResizeMouseUp(event: MouseEvent) {
        console.log('handleResizeMouseUp', resizeHandle);
        isResizing = false;
        data.state = AnnotationState.Selected;

        document.removeEventListener('mousemove', handleResize);
        document.removeEventListener('mouseup', handleResizeMouseUp);

        event.stopPropagation();
        event.preventDefault();
    }

    const handleMove = (event: MouseEvent) => {
        // Can't move from these states
        if (data.state === AnnotationState.Passive || data.state === AnnotationState.Editing) return;

        // Check if we've passed the drag threshold
        if (Math.abs(event.clientX - mouseDown.x) > DRAG_THRESHOLD || Math.abs(event.clientY - mouseDown.y) > DRAG_THRESHOLD) {
            data.state = AnnotationState.Moving;
            isDragging = true;
        }

        if (data.state === AnnotationState.Moving && isDragging) {
            data.x += event.movementX;
            data.y += event.movementY;
        }
    };

    const handleResize = (event: MouseEvent) => {
        if (data.state !== AnnotationState.Resizing || !isResizing) return;
        console.log('handleResize', resizeHandle);
        switch (resizeHandle) {
            case ResizeHandle.BottomRight:
                data.width += event.movementX;
                data.height += event.movementY;
                break;
            case ResizeHandle.BottomLeft:
                data.width -= event.movementX;
                data.height += event.movementY;
                data.x += event.movementX;
                break;
            case ResizeHandle.TopLeft:
                data.width += event.movementX;
                data.height -= event.movementY;
                data.x += event.movementX;
                data.y += event.movementY;
                break;
        }
    };

    function handleInput(event: Event) {
        const newText = (event.target as HTMLElement).innerText;
        data.text = newText; 
    }

    const handleDelete = (event: MouseEvent) => {
        onDelete(data.id);
        event.stopPropagation();
        event.preventDefault();
    };
</script>

<!-- TODO a11y stuff -->
<!-- svelte-ignore a11y-click-events-have-key-events -->
<!-- svelte-ignore a11y-no-static-element-interactions -->
<!-- svelte-ignore missing-declaration -->
<!-- svelte-ignore a11y-mouse-events-have-key-events -->
{#if data.state === AnnotationState.Editing}
<div
    role="textbox"
    tabindex="0"
    id={data.id}
    class="textbox {data.state}"
    style="left: {data.x}px; top: {data.y}px; width: {data.width}px; height: {data.height}px; font-size: {data.fontSize}px; font-family: {data.fontFamily};"
    contenteditable="true"
    on:mouseover={handleMouseOver}
    on:mouseout={handleMouseOut}
    on:mousedown={handleMouseDown}
    on:mouseup={handleMouseUp}
    bind:textContent={data.text}
>
    {#if [AnnotationState.Selected, AnnotationState.Moving, AnnotationState.Resizing].includes(data.state)}
        <button 
            class="delete-button"
            on:mousedown={handleDelete}
        >
            <X size={16} />
        </button>
        <!-- Resize handles -->
        <div role="button" tabindex="-1" class="resize-handle top-left" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.TopLeft)} />
        <div role="button" tabindex="-1" class="resize-handle bottom-left" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.BottomLeft)} />
        <div role="button" tabindex="-1" class="resize-handle bottom-right" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.BottomRight)} />
    {/if}
</div>
{:else}
<div
    role="textbox"
    tabindex="0"
    id={data.id}
    class="textbox {data.state}"
    style="left: {data.x}px; top: {data.y}px; width: {data.width}px; height: {data.height}px; font-size: {data.fontSize}px; font-family: {data.fontFamily};"
    contenteditable="false"
    on:mouseover={handleMouseOver}
    on:mouseout={handleMouseOut}
    on:mousedown={handleMouseDown}
    on:mouseup={handleMouseUp}
>
    {@html data.text}
    {#if [AnnotationState.Selected, AnnotationState.Moving, AnnotationState.Resizing].includes(data.state)}
        <button 
            class="delete-button"
            on:mousedown={handleDelete}
        >
            <X size={16} />
        </button>
        <!-- Resize handles -->
        <div role="button" tabindex="-1" class="resize-handle top-left" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.TopLeft)} />
        <div role="button" tabindex="-1" class="resize-handle bottom-left" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.BottomLeft)} />
        <div role="button" tabindex="-1" class="resize-handle bottom-right" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.BottomRight)} />
    {/if}
</div>
{/if}


<style>
    .textbox {
      position: absolute;
      padding: 4px;
      min-width: 100px;
      min-height: 24px;
      pointer-events: all;
      cursor: move;
      background-color: transparent;
      transition: border-color 0.2s;
    }

    .textbox.passive {
        border: none;
    }

    .textbox.focused,
    .textbox.selected,
    .textbox.editing,
    .textbox.moving,
    .textbox.resizing {
        border: 1px solid #00f;
    }

    .delete-button {
      position: absolute;
      top: -8px;
      right: -8px;
      width: 16px;
      height: 16px;
      padding: 0;
      border: none;
      background: #ff4444;
      color: white;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .delete-button:hover {
      background: #ff0000;
    }

    .resize-handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background-color: #52abf4;
      border-radius: 50%;
      cursor: se-resize;
      display: block;
    }

    .top-left {
      top: -5px;
      left: -5px;
      cursor: nw-resize;
    }

    .bottom-left {
      bottom: -5px;
      left: -5px;
      cursor: sw-resize;
    }

    .bottom-right {
      bottom: -5px;
      right: -5px;
      cursor: se-resize;
    }
</style>