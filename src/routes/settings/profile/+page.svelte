<script lang="ts">
    import { onMount } from 'svelte';
    import { writable } from 'svelte/store';
  
    // TODO: Dummy profile data, replace with fetching logic
    const userProfile = writable({
      firstName: '',
      lastName: '',
      email: '',
    });
  
    // Simulate fetching user data
    onMount(async () => {
      // Fetch user data from your API or store
      const profileData = await fetchUserProfile(); // Replace with your fetching logic
      userProfile.set(profileData);
    });
  
    async function fetchUserProfile() {
      // Replace with actual API call
      return {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };
    }
  
    function handleSubmit(event: Event) {
      event.preventDefault();
      // Handle form submission logic (e.g., update profile)
      const updatedProfile = {
        firstName: (event.target as HTMLFormElement).firstName.value,
        lastName: (event.target as HTMLFormElement).lastName.value,
        email: (event.target as HTMLFormElement).email.value,
      };
      console.log('Updated Profile:', updatedProfile);
      // Add your update logic here
    }
  </script>
  
  <style>
    .form-group {
      margin-bottom: 1rem;
    }
  </style>
  
  <div class="container">
    <h1 class="text-2xl font-bold">Profile Settings</h1>
    
    <form on:submit={handleSubmit} class="mt-4">
      <div class="form-group">
        <label for="firstName" class="block">First Name:</label>
        <input type="text" id="firstName" name="firstName" bind:value={$userProfile.firstName} required class="border rounded px-2 py-1 w-full"/>
      </div>
  
      <div class="form-group">
        <label for="lastName" class="block">Last Name:</label>
        <input type="text" id="lastName" name="lastName" bind:value={$userProfile.lastName} required class="border rounded px-2 py-1 w-full"/>
      </div>
  
      <div class="form-group">
        <label for="email" class="block">Email:</label>
        <input type="email" id="email" name="email" bind:value={$userProfile.email} required class="border rounded px-2 py-1 w-full"/>
      </div>
  
      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Update Profile</button>
    </form>
  </div>

  