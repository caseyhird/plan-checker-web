<script lang="ts" >
    function handlePasswordChange(event: Event) {
      event.preventDefault();
      // Handle password change logic here
      console.log("Password changed");
    }
  </script>
  
  <div>
    <h1 class="text-2xl font-bold">Change Password</h1>
    <form on:submit={handlePasswordChange} class="mt-4">
      <div class="form-group">
        <label for="currentPassword" class="block">Current Password:</label>
        <input type="password" id="currentPassword" required class="border rounded px-2 py-1 w-full" />
      </div>
  
      <div class="form-group">
        <label for="newPassword" class="block">New Password:</label>
        <input type="password" id="newPassword" required class="border rounded px-2 py-1 w-full" />
      </div>
  
      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Change Password</button>
    </form>
  </div>
  