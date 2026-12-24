<script>
	import Diagram from '../Diagram.svelte';
	/** @type {Array<{ call: string[], stack: string[] }>} */
	const steps = [
		{ call: ['getglobal', '"add"'], stack: ['add'] },
		{ call: ['pushinteger', '40'], stack: ['add', '40'] },
		{ call: ['pushinteger', '2'], stack: ['add', '40', '2'] },
		{ call: ['pcall', '2 in, 1 out'], stack: ['42'] },
		{ call: ['pop', '1'], stack: [] }
	];
</script>

<Diagram width={740} height={240} label="The stack while calling add(40, 2): push the function, push both arguments, pcall replaces them with 42, pop empties it">
	{#each steps as { call, stack }, i (i)}
		{@const x = 60 + i * 138}
		<path class="plain" d="M{x} 20V160H{x + 100}V20" />
		{#each stack as value, j (j)}
			<rect class={j === stack.length - 1 ? 'hot' : 'box'} x={x + 6} y={118 - j * 42} width="88" height="36" rx="4" />
			<text class="mid b {j === stack.length - 1 ? 'ink' : ''}" x={x + 50} y={141 - j * 42}>{value}</text>
			{#if i === 2}<text class="t" x={x + 104} y={140 - j * 42}>{j - 3}</text>{/if}
		{/each}
		<text class="mid b" x={x + 50} y="188">{call[0]}</text>
		<text class="mid t" x={x + 50} y="208">{call[1]}</text>
	{/each}
	{#each [1, 2, 3] as n (n)}<text class="end t" x="46" y={182 - n * 42}>{n}</text>{/each}
	{#snippet caption()}Positive positions count from the bottom and negative ones from the top, so <code>-1</code> is always the newest value (highlighted). <code>lua_pcall</code> removes the function and its arguments, then pushes the results.{/snippet}
</Diagram>
