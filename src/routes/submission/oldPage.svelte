<script lang="ts">
    import * as Card from "$lib/components/ui/card/index.js";

    const submission = "In F. Scott Fitzgerald's The Great Gatsby, the American Dream is portrayed as an elusive and often unattainable goal. Through Jay Gatsby's relentless pursuit of Daisy Buchanan, Fitzgerald critiques the notion that wealth and material possessions guarantee happiness. The green light across the water, symbolizing the dream itself, serves as a constant reminder of the tension between the idealized vision and the harsh reality. Gatsby's fixation on Daisy represents his attempt to attain the American Dream, which he believes is embodied in her wealth, status, and beauty. However, as the novel progresses, it becomes clear that Daisy is merely a symbol of Gatsby's own aspirations, rather than a genuine object of affection. Fitzgerald highlights the superficiality of Gatsby's desire through his lavish parties and extravagant lifestyle, demonstrating how the pursuit of wealth and status can lead to emptiness and disillusionment. Moreover, the character of George Wilson serves as a stark contrast to Gatsby's romanticized vision. Wilson's desperation and tragic demise illustrate the consequences of chasing an unattainable dream. His wife, Myrtle, trapped in a loveless marriage, further underscores the disillusionment that can result from pursuing material possessions and social status. The green light, initially a beacon of hope, gradually becomes a symbol of the unbridgeable gap between reality and illusion. As Gatsby's dream slips further away, the light's significance evolves from promise to mockery. Nick Carraway's observation that Gatsby's dream is \"already behind him\" (Fitzgerald 189) underscores the futility of Gatsby's pursuit. In conclusion, Fitzgerald's portrayal of the American Dream in The Great Gatsby reveals the tension between the idealized vision and the harsh reality. Through Gatsby's tragic narrative, Fitzgerald cautions against the pursuit of wealth and status as the ultimate goals, instead highlighting the importance of genuine human connection and self-awareness. The green light, once a symbol of hope, ultimately serves as a reminder of the elusiveness of the American Dream.";
    // const feedback = "In F. Scott Fitzgerald's The Great Gatsby, the American Dream is portrayed as an elusive and often unattainable goal. Through Jay Gatsby's relentless pursuit of Daisy Buchanan, Fitzgerald critiques the notion that wealth and material possessions guarantee happiness. The green light across the water, symbolizing the dream itself, serves as a constant reminder of the tension between the idealized vision and the harsh reality. Gatsby's fixation on Daisy represents his attempt to attain the American Dream, which he believes is embodied in her wealth, status, and beauty. However, as the novel progresses, it becomes clear that Daisy is merely a symbol of Gatsby's own aspirations, rather than a genuine object of affection. Fitzgerald highlights the superficiality of Gatsby's desire through his lavish parties and extravagant lifestyle, demonstrating how the pursuit of wealth and status can lead to emptiness and disillusionment. Moreover, the character of George Wilson serves as a stark contrast to Gatsby's romanticized vision. Wilson's desperation and tragic demise illustrate the consequences of chasing an unattainable dream. His wife, Myrtle, trapped in a loveless marriage, further underscores the disillusionment that can result from pursuing material possessions and social status. The green light, initially a beacon of hope, gradually becomes a symbol of the unbridgeable gap between reality and illusion. As Gatsby's dream slips further away, the light's significance evolves from promise to mockery. Nick Carraway's observation that Gatsby's dream is \"already behind him\" (Fitzgerald 189) underscores the futility of Gatsby's pursuit. In conclusion, Fitzgerald's portrayal of the American Dream in The Great Gatsby reveals the tension between the idealized vision and the harsh reality. Through Gatsby's tragic narrative, Fitzgerald cautions against the pursuit of wealth and status as the ultimate goals, instead highlighting the importance of genuine human connection and self-awareness. The green light, once a symbol of hope, ultimately serves as a reminder of the elusiveness of the American Dream.";

    const feedback = `
    Strengths:
Effective analysis of green light symbolism
Good use of textual evidence (Nick's quote on p. 189)
Logical structure and organization
Clear thesis statement that sets up the essay's focus on the American Dream
Strong exploration of the American Dream through characters (Gatsby, Daisy, Wilson)
Weaknesses:
Repetition in analysis (green light significance)
Conclusion feels summary-like; lacks synthesis and deeper insight
Limited character analysis, particularly for Gatsby's motivations and backstory
Quote from Nick Carraway could be more contextualized
Some sentences feel repetitive; varying sentence structure and language would improve engagement    
    `;
</script>
  
<div class="flex w-full h-screen">
    <Card.Root class="w-1/2 m-4 overflow-auto">
      <Card.Header>
        <Card.Title class="text-2xl">Submission</Card.Title>
      </Card.Header>
      <Card.Content>
        <p>Neil Perry: "<b>Beyond the Green Light</b>"
          <br>
          <br>
          {submission}
        </p>
      </Card.Content>
    </Card.Root>
  
    <Card.Root class="w-1/2 m-4 overflow-auto">
      <Card.Header>
        <Card.Title class="text-2xl">AI Feedback</Card.Title>
      </Card.Header>
      <Card.Content>
        <p><b>Strengths:</b>
            <br>
            Effective analysis of green light symbolism
            <br>
            Good use of textual evidence (Nick's quote on p. 189)
            <br>
            Logical structure and organization
            <br>
            Clear thesis statement that sets up the essay's focus on the American Dream
            <br>
            Strong exploration of the American Dream through characters (Gatsby, Daisy, Wilson)
            <br>
            <b> Weaknesses:</b>
            <br>
            Repetition in analysis (green light significance)
            <br>
            Conclusion feels summary-like; lacks synthesis and deeper insight
            <br>
            Limited character analysis, particularly for Gatsby's motivations and backstory
            <br>
            Quote from Nick Carraway could be more contextualized
            <br>
            Some sentences feel repetitive; varying sentence structure and language would improve engagement</p>
      </Card.Content>
    </Card.Root>
    <aside class="bg-background fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r sm:flex">
      <p>bar</p>
  </aside>
  </div>
