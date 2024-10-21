<script lang="ts">
    import { onMount } from 'svelte';
    import * as Card from "$lib/components/ui/card/index.js";


    const essay = `<b>Beyond the Green Light</b>
    <br>
    <br>
<mark class="highlight" data-popup="Excellent introduction that clearly sets up the essay's focus on Fitzgerald's portrayal of the American Dream.">In F. Scott Fitzgerald's The Great Gatsby, the American Dream is portrayed as an elusive and often unattainable goal.</mark> Through Jay Gatsby's relentless pursuit of Daisy Buchanan, Fitzgerald critiques the notion that wealth and material possessions guarantee happiness. <mark class="highlight" data-popup="Great job analyzing the symbolism of the green light! You effectively explain its significance and set up its recurring theme throughout the essay.">The green light across the water, symbolizing the dream itself, serves as a constant reminder of the tension between the idealized vision and the harsh reality.</mark>
<br>
<br>
<mark class="highlight" data-popup="Well-done! You clearly articulate Gatsby's motivations and desires, providing a solid foundation for your analysis.">Gatsby's fixation on Daisy represents his attempt to attain the American Dream, which he believes is embodied in her wealth, status, and beauty.</mark> However, as the novel progresses, it becomes clear that Daisy is merely a symbol of Gatsby's own aspirations, rather than a genuine object of affection. Fitzgerald highlights the superficiality of Gatsby's desire through his lavish parties and extravagant lifestyle, demonstrating how the pursuit of wealth and status can lead to emptiness and disillusionment.
<br>
<br>
Moreover, <mark class="highlight" data-popup="While you effectively use Wilson as a contrast, consider adding more depth to your analysis of his character. How does his desperation and tragic demise specifically relate to the American Dream?">the character of George Wilson serves as a stark contrast to Gatsby's romanticized vision</mark>. Wilson's desperation and tragic demise illustrate the consequences of chasing an unattainable dream. His wife, Myrtle, trapped in a loveless marriage, further underscores the disillusionment that can result from pursuing material possessions and social status.
<br>
<br>
<mark class="highlight" data-popup="Nice analysis, but consider varying sentence structure to improve flow. These two sentences are similar in structure; try mixing short and long sentences.">The green light, initially a beacon of hope, gradually becomes a symbol of the unbridgeable gap between reality and illusion. As Gatsby's dream slips further away, the light's significance evolves from promise to mockery.</mark> Nick Carraway's observation that Gatsby's dream is "already behind him" (Fitzgerald 189) underscores the futility of Gatsby's pursuit.
<br>
<br>
In conclusion, Fitzgerald's portrayal of the American Dream in The Great Gatsby reveals the tension between the idealized vision and the harsh reality. Through Gatsby's tragic narrative, Fitzgerald cautions against the pursuit of wealth and status as the ultimate goals, instead highlighting the importance of genuine human connection and self-awareness. The green light, once a symbol of hope, ultimately serves as a reminder of the elusiveness of the <mark class="highlight" data-popup="To strengthen your essay, consider addressing potential counterarguments or complexities in Fitzgerald's portrayal of the American Dream. This would add depth and nuance to your analysis.">American Dream.</mark>
<br>
<br>
`;
    
    let popupElement: HTMLElement;
    let popupText: string;
    
    onMount(() => {
      const highlights = document.querySelectorAll('.highlight');
      highlights.forEach((highlight) => {
        highlight.addEventListener('mouseenter', () => {
          popupText = highlight.getAttribute('data-popup') ?? '';
          const rect = highlight.getBoundingClientRect();

          popupElement.style.left = `${rect.left}px`;
          popupElement.style.top = `${rect.bottom + 10}px`;
          popupElement.style.display = 'block';
        });
        highlight.addEventListener('mouseleave', () => {
          popupElement.style.display = 'none';
        });
      });
    });
</script>
    
<style>
    .highlight {
      background-color: #f1f1f1;
      padding: 2px 4px;
      border-radius: 4px;
      cursor: pointer;
      position: relative;
    }
    
    .popup {
      position: absolute;
      background-color: #333;
      color: #fff;
      padding: 8px;
      border-radius: 4px;
      font-size: 14px;
      max-width: 200px;
      z-index: 1;
      display: none;
    }
</style>
    
<Card.Root class="w-full m-4 overflow-auto">
    <Card.Header>
        <Card.Title class="text-2xl">AI Analysis</Card.Title>
    </Card.Header>
    <Card.Content>
        <div class="essay">
            {@html essay}
        </div>

        <div bind:this={popupElement} class="popup">
            {popupText}
        </div>
    </Card.Content>
</Card.Root>