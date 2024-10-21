<script lang="ts">
    import { onMount } from 'svelte';
    import * as Popover from "$lib/components/ui/popover/index.js";

    type Comment = {
        content: string;
        source: string;
    };

    let essay = '';
    let comments: Comment[] = [
        { content: 'This is a great point!', source: 'commenting system' },
        { content: 'I disagree with this part.', source: 'consectetur adipiscing elit' }
    ];
    
    let commentPopupVisible = false;
    let commentPopupPosition = { x: 0, y: 0 };
    let commentPopupText = '';
  
    onMount(() => {
      essay = `This is a sample essay with a <mark>commenting system</mark>. You can add comments to different parts of the text, and view them in two different ways: as highlights on the text that show a popup with the comment when hovered over, and in a sidebar that lists all the comments on the page.
  
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
  
  Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?`;
      });

    function handleMouseOver(event: MouseEvent) {
        if (event.target && event.target instanceof HTMLElement && event.target.tagName === 'MARK') {
            commentPopupVisible = true;
            console.log(event);
            //const comment = comments.find(c => c.source === event.target.te);
            //commentPopupText = comment?.content ?? '';
            //commentPopupPosition = { x: event.clientX, y: event.clientY };
        }
  }
  
    function hideCommentPopup() {
      commentPopupVisible = false;
    }
  </script>
  
  <main class="container">
    <div class="essay" on:mouseover={handleMouseOver} on:mouseleave={hideCommentPopup} on:focus={() => hideCommentPopup()} role="region">
      {#each essay.split('\n') as paragraph, i}
        <p>{@html paragraph}</p>
      {/each}
    </div>
  
    <div class="sidebar">
      <h2>Comments</h2>
      <div class="comment-list">
        {#each comments as comment}
          <div class="comment">
            <h3>{comment.content}</h3>
            <p>{comment.source}</p>
          </div>
        {/each}
      </div>
    </div>
  
    {#if commentPopupVisible}
<Popover.Root>
  <Popover.Trigger>Open</Popover.Trigger>
  <Popover.Content>Place content for the popover here.</Popover.Content>
</Popover.Root>{/if}

    {#if commentPopupVisible}
      <div class="comment-popup" style="left: {commentPopupPosition.x}px; top: {commentPopupPosition.y}px;">
        {commentPopupText}
      </div>
    {/if}
  </main>
  
  <style>
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      display: flex;
    }
  
    .essay {
      flex: 1;
      font-size: 1.1rem;
      line-height: 1.6;
      margin-bottom: 40px;
    }
  
    .comment-highlight {
      background-color: yellow;
      cursor: pointer;
    }
  
    .sidebar {
      width: 300px;
      background-color: #f4f4f4;
      overflow-y: auto;
      padding: 20px;
    }
  
    .comment {
      background-color: #f4f4f4;
      padding: 10px;
      margin-bottom: 10px;
    }
  
    .comment-popup {
      position: absolute;
      background-color: #f4f4f4;
      padding: 10px;
      border: 1px solid #ccc;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
      z-index: 1;
    }
  </style>