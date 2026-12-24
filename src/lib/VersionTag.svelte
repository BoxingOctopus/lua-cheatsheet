<script>
	import { Badge } from 'flowbite-svelte';
	/** @type {{ tag: string }} */
	let { tag } = $props();
</script>

{#if tag}<Badge color="gray" class="shrink-0 font-mono text-[11px] font-medium whitespace-nowrap">Lua {tag}</Badge>{/if}
