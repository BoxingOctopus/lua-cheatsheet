<script>
	// Frame for the SVG diagrams: a caption, and sideways scrolling on narrow screens so the
	// labels stay readable.
	/** @type {{ label: string, width: number, height: number, caption?: import('svelte').Snippet, children: import('svelte').Snippet }} */
	let { label, width, height, caption, children } = $props();
</script>

<figure class="grid min-w-0 gap-3 rounded-lg border border-rule bg-surface p-5">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="overflow-x-auto" tabindex="0" role="group" aria-label={label}>
		<svg class="dg mx-auto" viewBox="0 0 {width} {height}" style="min-width: {Math.min(width, 600)}px; max-width: {width * 1.15}px" role="img" aria-label={label}>
			{@render children()}
		</svg>
	</div>
	{#if caption}<figcaption class="max-w-[72ch] text-sm text-muted">{@render caption()}</figcaption>{/if}
</figure>
