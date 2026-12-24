<script>
	// Jump links to a page's sections, each with its moon phase.
	import MoonPhase from './MoonPhase.svelte';

	/** @type {{ links: Array<[string, string]>, label?: string }} */
	let { links, label = 'Sections' } = $props();
</script>

<nav class="chips" aria-label={label}>
	{#each links as [id, text], index (id)}
		<a href="#{id}"><MoonPhase {index} total={links.length} size={13} />{text}</a>
	{/each}
</nav>
