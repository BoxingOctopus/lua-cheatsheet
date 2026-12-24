<script>
	import Diagram from '../Diagram.svelte';
	const cells = ['"a"', 'nil', '"c"', 'nil'];
</script>

<Diagram width={600} height={150} label="A table with a at 1, nil at 2, c at 3 and nil after. Both 1 and 3 are borders, so the length operator may return either.">
	{#each cells as cell, i (i)}
		<text class="mid t" x={150 + i * 100} y="22">{i + 1}</text>
		<rect class={cell === 'nil' ? 'box dash' : 'hot'} x={100 + i * 100} y="32" width="100" height="44" />
		<text class="mid {cell === 'nil' ? 't' : 'ink b'}" x={150 + i * 100} y="59">{cell}</text>
	{/each}
	<path class="line" d="M200 112V82" /><path class="line" d="M400 112V82" />
	<text class="mid" x="200" y="132">border: 1</text><text class="mid" x="400" y="132">border: 3</text>
	{#snippet caption()}A border is any position holding a value with nil right after it. With a hole there are several, and <code>#t</code> may return any of them.{/snippet}
</Diagram>
