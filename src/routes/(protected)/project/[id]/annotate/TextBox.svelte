<script lang="ts">
    import { X } from "lucide-svelte";
    import { type TextAnnotation, AnnotationState } from "./types.client.js";
    import { onMount } from "svelte";

    export let data: TextAnnotation;
    export let onDelete: (id: string) => void;

    let mouseDown: { x: number, y: number } = { x: data.x, y: data.y };
    let isDragging = false;
    let isResizing = false;
    let resizeHandle: ResizeHandle | null = null;
    let textboxContent: HTMLElement;
    const DRAG_THRESHOLD = 5;

    enum ResizeHandle {
        TopLeft = 'top-left',
        BottomLeft = 'bottom-left',
        BottomRight = 'bottom-right'
    }

    onMount(() => {
        // Initialize the content with preserved formatting
        if (textboxContent) {
            textboxContent.innerHTML = data.text.replace(/\n/g, '<br>');
        }
    });

    const handleMouseOver = () => {
        if (data.state === AnnotationState.Passive) data.state = AnnotationState.Focused;
    };
    
    const handleMouseOut = () => {
        if (data.state === AnnotationState.Focused) data.state = AnnotationState.Passive;
    };

    const handleMouseDown = (event: MouseEvent) => {
        mouseDown = { x: event.clientX, y: event.clientY };
        document.addEventListener('mousemove', handleMove);
        event.stopPropagation();
        event.preventDefault();
    };

    const handleResizeMouseDown = (event: MouseEvent, handle: ResizeHandle) => {
        isResizing = true;
        resizeHandle = handle;
        data.state = AnnotationState.Resizing;

        document.addEventListener('mousemove', handleResize);
        document.addEventListener('mouseup', handleResizeMouseUp);

        event.stopPropagation();
        event.preventDefault();
    };

    const handleMouseUp = (event: MouseEvent) => {
        switch (data.state) {
            case AnnotationState.Passive:
                break;
            case AnnotationState.Focused:
                data.state = AnnotationState.Selected;
                break;
            case AnnotationState.Selected:
                data.state = AnnotationState.Editing;
                break;
            case AnnotationState.Editing:
                // Save the formatted content when exiting edit mode
                if (textboxContent) {
                    data.text = textboxContent.innerHTML;
                }
                break;
            case AnnotationState.Moving:
                data.state = AnnotationState.Selected;
                isDragging = false;
                break;
        }
        document.removeEventListener('mousemove', handleMove);
        event.stopPropagation();
        event.preventDefault();
    };

    function handleResizeMouseUp(event: MouseEvent) {
        isResizing = false;
        data.state = AnnotationState.Selected;

        document.removeEventListener('mousemove', handleResize);
        document.removeEventListener('mouseup', handleResizeMouseUp);

        event.stopPropagation();
        event.preventDefault();
    }

    const handleMove = (event: MouseEvent) => {
        if (data.state === AnnotationState.Passive || data.state === AnnotationState.Editing) return;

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
                data.width -= event.movementX;
                data.height -= event.movementY;
                data.x += event.movementX;
                data.y += event.movementY;
                break;
        }
    };

    function handleInput(event: Event) {
        // Store the cursor position
        const selection = window.getSelection();
        const range = selection?.getRangeAt(0);
        
        // Update the data while preserving formatting
        if (textboxContent) {
            data.text = textboxContent.innerHTML;
        }

        // Restore the cursor position after the update
        if (selection && range && textboxContent) {
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            
            const selection = window.getSelection();
            const range = selection?.getRangeAt(0);
            if (range) {
                const isAtEnd = !range.startContainer.nextSibling;
                const br = document.createElement('br');
                range.deleteContents();
                range.insertNode(br);
                
                // Add a zero-width space after the <br> if it's at the end
                // This forces the browser to render the newline
                if (isAtEnd) {
                    const br2 = document.createElement('br');
                    range.insertNode(br2);
                    range.setStartAfter(br2);
                    range.setEndAfter(br2);
                } else {
                    range.setStartAfter(br);
                    range.setEndAfter(br);
                }
                
                // Move the cursor after the <br> (and zwsp if added)
                selection?.removeAllRanges();
                selection?.addRange(range);
                
                handleInput(event);
            }
        }
    };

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
<div
    role="textbox"
    tabindex="0"
    id={data.id}
    class="textbox-container {data.state}"
    style="left: {data.x}px; top: {data.y}px; width: {data.width}px; min-height: {data.height}px;"
    on:mouseover={handleMouseOver}
    on:mouseout={handleMouseOut}
    on:mousedown={handleMouseDown}
    on:mouseup={handleMouseUp}
>
    <div 
        bind:this={textboxContent}
        class="textbox-content"
        style="font-size: {data.fontSize}px; font-family: {data.fontFamily};"
        contenteditable={data.state === AnnotationState.Editing}
        on:input={handleInput}
        on:keydown={handleKeyDown}
    ></div>

    {#if [AnnotationState.Selected, AnnotationState.Moving, AnnotationState.Resizing].includes(data.state)}
        <button 
            class="delete-button"
            on:mousedown={handleDelete}
        >
            <X size={16} />
        </button>
        <!-- Resize handles -->
        <div role="button" tabindex="-1" class="resize-handle top-left" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.TopLeft)}></div>
        <div role="button" tabindex="-1" class="resize-handle bottom-left" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.BottomLeft)}></div>
        <div role="button" tabindex="-1" class="resize-handle bottom-right" on:mousedown={(e) => handleResizeMouseDown(e, ResizeHandle.BottomRight)}></div>
    {/if}
</div>

<style>
    .textbox-container {
        position: absolute;
        min-width: 100px;
        box-sizing: border-box;
        pointer-events: all;
        cursor: move;
        background-color: transparent;
        transition: border-color 0.2s;
    }

    .textbox-content {
        width: 100%;
        height: 100%;
        padding: 4px;
        white-space: pre-wrap;
        word-wrap: break-word;
        overflow-wrap: break-word;
        box-sizing: border-box;
        line-height: 1.2;
        display: inline-block;
    }

    .textbox-container.passive {
        border: none;
    }

    .textbox-container.focused,
    .textbox-container.selected,
    .textbox-container.editing,
    .textbox-container.moving,
    .textbox-container.resizing {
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