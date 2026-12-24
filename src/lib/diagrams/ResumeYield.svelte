<script>
	import Diagram from '../Diagram.svelte';
	/** @type {Array<[string, string, boolean]>} */
	const messages = [
		['resume(co, 1)', 'a = 1', true],
		['returns true, "first"', 'yield("first")', false],
		['resume(co, 2)', 'yield returns 2, so b = 2', true],
		['returns true, "done"', 'return "done"', false]
	];
</script>

<Diagram width={740} height={300} label="Values passed between the caller and the coroutine: resume arguments go in, yield arguments come out">
	<rect class="box" x="130" y="10" width="140" height="38" rx="6" /><text class="mid b" x="200" y="34">caller</text>
	<rect class="box" x="430" y="10" width="140" height="38" rx="6" /><text class="mid b" x="500" y="34">coroutine</text>
	<path class="plain dash" d="M200 48V290M500 48V290" />
	{#each messages as [left, right, inward], i (left)}
		{@const y = 88 + i * 56}
		<rect class={inward ? 'solid' : 'hot'} x={inward ? 494 : 194} y={y - 6} width="12" height={i === 3 || (inward && i === 4) ? 40 : 44} rx="3" />
		<path class="line" d={inward ? `M208 ${y}H490` : `M492 ${y}H210`} />
		<text class="end" x="184" y={y + 5}>{left}</text>
		<text x="516" y={y + 5}>{right}</text>
		<text class="mid b" x="350" y={y - 9}>{['1', '"first"', '2', '"done"'][i]}</text>
	{/each}
	{#snippet caption()}The first <code>resume</code> passes the function’s arguments. After that, whatever you give <code>resume</code> comes out of the <code>yield</code> that was waiting.{/snippet}
</Diagram>
