<script>
    let subscriptionActive = true;
    let subscriptionType = "Premium";
    let nextBillingDate = "November 23, 2024";
    
    function cancelSubscription() {
      subscriptionActive = false;
      // Here you would typically make an API call to cancel the subscription
    }
    </script>
    
    <main>
      <h2>Your Subscription</h2>
    
      <p><strong>Current Status:</strong> {subscriptionActive ? "Active" : "Cancelled"}</p>
    
      {#if subscriptionActive}
        <p>Your {subscriptionType} subscription is currently active. Here are the details:</p>
    
        <ul>
          <li><strong>Subscription Type:</strong> {subscriptionType}</li>
          <li><strong>Next Billing Date:</strong> {nextBillingDate}</li>
        </ul>
    
        <h3>Manage Your Subscription</h3>
    
        <p>
          If you wish to cancel your subscription, please click the button below. 
          Please note that cancelling will take effect at the end of your current billing period.
        </p>
    
        <button on:click={cancelSubscription} class="cancel-button">
          Cancel Subscription
        </button>
    
        <p class="note">
          <strong>Note:</strong> Cancelling your subscription will result in the loss of Premium features 
          at the end of your current billing period.
        </p>
    
      {:else}
        <p>
          Your subscription has been cancelled. You will continue to have access to Premium features 
          until the end of your current billing period.
        </p>
    
        <p>If you change your mind, you can reactivate your subscription at any time.</p>
    
        <button on:click={() => subscriptionActive = true} class="reactivate-button">
          Reactivate Subscription
        </button>
      {/if}
    </main>
    
    <style>
      main {
        font-family: Arial, sans-serif;
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
      }
    
      h2 {
        color: #333;
      }
    
      ul {
        padding-left: 20px;
      }
    
      .cancel-button {
        background-color: #ff3e00;
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
      }
    
      .reactivate-button {
        background-color: #40b3ff;
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
      }
    
      .note {
        font-size: 0.9em;
        color: #666;
        margin-top: 20px;
      }
    </style>
    