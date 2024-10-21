<script lang="ts">
    import { onMount, setContext } from 'svelte';
    import CommentPopup from './CommentPopup.svelte';

    let essayRaw = `
  ## My Thoughtful Essay
  
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus efficitur sapien quis turpis finibus, non commodo sem varius. Praesent finibus ex eget risus rutrum, vel cursus nisl luctus. Sed laoreet nisl vel magna fringilla, vel lacinia elit tincidunt. Praesent non enim vel nisl ultrices suscipit. Aliquam eleifend mauris in eros ultricies, vel gravida ligula tincidunt. Nulla facilisi. Donec lobortis, libero vel molestie bibendum, nibh magna lobortis sapien, vel molestie bibendum nibh magna.
  
  Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vivamus finibus ex vel neque fringilla, vel cursus nisl luctus. Sed laoreet nisl vel magna fringilla, vel lacinia elit tincidunt. Praesent non enim vel nisl ultrices suscipit. Aliquam eleifend mauris in eros ultricies, vel gravida ligula tincidunt. Nulla facilisi. Donec lobortis, libero vel molestie bibendum, nibh magna lobortis sapien, vel molestie bibendum nibh magna.
  
  Suspendisse non nulla vel nisl ultrices suscipit. Aliquam eleifend mauris in eros ultricies, vel gravida ligula tincidunt. Nulla facilisi. Donec lobortis, libero vel molestie bibendum, nibh magna lobortis sapien, vel molestie bibendum nibh magna.
  `;
  
  let comments = [
      {
        id: 1,
        text: "Great introduction!",
        start: 12,
        end: 76
      },
      {
        id: 2, 
        text: "Could use some more detail here.",
        start: 195,
        end: 267
      },
      {
        id: 3,
        text: "Interesting conclusion.",
        start: 400,
        end: 500
      }
    ];
    
  
    function insertMarks(text: string) {
      // for each comment, insert a <mark> tag at position start and end in the text
      // start with the last comment and work backwards so the indices don't change
      for (let i = comments.length - 1; i >= 0; i--) {
        const comment = comments[i];
        text = text.slice(0, comment.start) + '<mark data-comment-id="' + comment.id + '">' + text.slice(comment.start, comment.end) + '</mark>' + text.slice(comment.end);
      }
      return text;
    }
  
    let essay = insertMarks(essayRaw);
  
    let highlightedCommentId: number | null = null;
    let highlightedCommentElement: HTMLElement | null = null;
  
    function toggleComment(commentId: number | null, event: MouseEvent | null) {
      highlightedCommentId = highlightedCommentId === commentId ? null : commentId;
      if (highlightedCommentId) {
        highlightedCommentElement = event?.target as HTMLElement;
      } else {
        highlightedCommentElement = null;
      }
    }
  
    let essayElem: HTMLElement | null = null;
  
    onMount(() => {
      // Add event listeners to essay text
      const marks = essayElem?.querySelectorAll('mark');
      marks?.forEach(mark => {
        mark.addEventListener('mouseenter', (event) => toggleComment(parseInt(mark.dataset.commentId ?? '0'), event));
        mark.addEventListener('mouseleave', () => toggleComment(null, null));
      });
    });
  
    setContext('highlightedCommentElement', highlightedCommentElement);
  </script>
  
  <style>
    mark {
      background-color: #f0f0f0;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
  
    mark:hover {
      background-color: #e0e0e0;
    }
  
    .comment-popup {
      position: absolute;
      background-color: #333;
      color: #fff;
      padding: 10px;
      border-radius: 5px;
      z-index: 100;
    }
  </style>
  
  <div class="essay-container">
    <div class="essay" bind:this={essayElem}>
      {@html essay}
    </div>
  
    {#if highlightedCommentId !== null}
      <CommentPopup commentId={highlightedCommentId} comments={comments} posLeft={0} posTop={0} />
    {/if}
  </div>