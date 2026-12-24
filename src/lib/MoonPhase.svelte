<script>
	// A moon that waxes down the page: thin at the first section, full at the last.
	/** @type {{ index: number, total: number, size?: number }} */
	let { index, total, size = 16 } = $props();
	const r = 9;
	let lit = $derived(total < 2 ? 1 : 0.12 + (0.88 * index) / (total - 1));
	let path = $derived(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * Math.abs(1 - 2 * lit)} ${r} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${-r}`);
</script>

<svg viewBox="-10 -10 20 20" width={size} height={size} class="shrink-0" aria-hidden="true">
	<circle {r} fill="none" stroke="var(--accent)" stroke-width="1" />
	<path d={path} fill="var(--accent)" />
</svg>
