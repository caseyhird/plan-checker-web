
    <script lang="ts">
        type Comment = {
        id: number;
        text: string;
        start: number;
        end: number;
    }

    export let commentId: number;
    export let comments: Comment[];
    export let posLeft: number;
    export let posTop: number;
  </script>
  
  <div class="comment-popup" style="position: absolute; {posLeft ? `left: ${posLeft};` : ''} {posTop ? `top: ${posTop};` : ''}">
    {comments.find(c => c.id === commentId)?.text ?? 'No comment found'}
  </div>