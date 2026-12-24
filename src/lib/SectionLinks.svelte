<script>
	// Jump links to a page's sections, as small Flowbite buttons.
	import { Button } from 'flowbite-svelte';
	import MoonPhase from './MoonPhase.svelte';

	/** @type {{ links: Array<[string, string]>, label?: string }} */
	let { links, label = 'Sections' } = $props();
</script>

<nav class="toc" aria-label={label}>
	{#each links as [id, text], index (id)}
		<Button href="#{id}" color="alternative" size="xs" class="shrink-0 gap-1.5 px-2.5 py-1 text-[13px] font-normal"><MoonPhase {index} total={links.length} size={13} />{text}</Button>
	{/each}
</nav>
