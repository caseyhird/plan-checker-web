<script lang="ts">
	// TODO: Use shadcn-svelte for nicer design and validation

    // TODO: orm
    type Project = {
        name: string;
        description: string;
        status: string;
        price: number;
        sales: number;
        createdAt: string;
    }
    export let project: Project;
</script>

<form>
	<h2>Vertical Form</h2>
	<div class="form-group">
		<label for="name">Name:</label>
		<input type="text" id="name" bind:value={project.name} required />
	</div>
	<div class="form-group">
		<label for="description">Description:</label>
		<input type="text" id="description" bind:value={project.description} required />
	</div>
	<div class="form-group">
		<label for="status">Status:</label>
		<input type="text" id="status" bind:value={project.status} required />
	</div>
	<div class="form-group">
		<label for="price">Price:</label>
		<input type="number" id="price" bind:value={project.price} required />
	</div>
	<div class="form-group">
		<label for="sales">Sales:</label>
		<input type="number" id="sales" bind:value={project.sales} required />
	</div>
	<div class="form-group">
		<label for="createdAt">Created At:</label>
		<input type="date" id="createdAt" bind:value={project.createdAt} required />
	</div>
	<button type="submit">Submit</button>
</form>


<style>
	form {
		max-width: 500px;
		margin: 40px auto;
		padding: 20px;
		border: 1px solid #ddd;
		border-radius: 10px;
		box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
	}

	.form-group {
		margin-bottom: 20px;
	}

	label {
		display: block;
		margin-bottom: 10px;
	}

	input, textarea {
		width: 100%;
		padding: 10px;
		font-size: 16px;
		border: 1px solid #ccc;
	}

	.image-previews {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.image-previews img {
		width: 100px;
		height: 100px;
		object-fit: cover;
		border-radius: 10px;
	}
</style>