<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>scraps</title>
	<meta name="description" content="One-off portable HTML scraps made by agents." />
</svelte:head>

<main>
	<header>
		<h1>scraps</h1>
		<p>One-off portable HTML scraps, made by agents.</p>
	</header>

	{#if data.scraps.length === 0}
		<p class="empty">No scraps yet.</p>
	{:else}
		<ul class="grid">
			{#each data.scraps as scrap}
				<li>
					<a href={`/${scrap.slug}/`}>
						<img
							src={`/${scrap.slug}/screenshot.png`}
							alt={`Screenshot of ${scrap.title}`}
							loading="lazy"
						/>
						<div class="body">
							<h2>{scrap.title}</h2>
							<p>{scrap.description}</p>
							<time datetime={scrap.date}>{scrap.date}</time>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</main>

<style>
	:global(body) {
		margin: 0;
		background: #f6f4ef;
		color: #1d1c19;
		font-family:
			system-ui,
			-apple-system,
			'Segoe UI',
			sans-serif;
	}

	main {
		width: min(100% - 2rem, 72rem);
		margin: 0 auto;
		padding: 3rem 0 5rem;
	}

	header {
		margin-bottom: 2.5rem;
	}

	h1 {
		margin: 0;
		font-size: clamp(2rem, 5vw, 3.25rem);
		letter-spacing: -0.04em;
	}

	header p {
		margin: 0.5rem 0 0;
		color: #625e55;
	}

	.empty {
		padding: 3rem 1rem;
		border: 1px dashed #c9c4b9;
		border-radius: 12px;
		color: #625e55;
		text-align: center;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
		gap: 1.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.grid a {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		border: 1px solid #ded9ce;
		border-radius: 12px;
		background: #fffdf9;
		color: inherit;
		text-decoration: none;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}

	.grid a:hover {
		border-color: #a7a196;
		transform: translateY(-2px);
	}

	.grid img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 10;
		object-fit: cover;
		object-position: top;
		border-bottom: 1px solid #ded9ce;
		background: #ece8df;
	}

	.body {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 0.4rem;
		padding: 0.9rem 1rem 1rem;
	}

	h2 {
		margin: 0;
		font-size: 1.1rem;
	}

	.body p {
		flex: 1;
		margin: 0;
		color: #4e4a43;
		font-size: 0.95rem;
		line-height: 1.5;
	}

	time {
		color: #8a857b;
		font-size: 0.8rem;
	}
</style>
