<script>
	import Diagram from '../Diagram.svelte';
	const letters = [...'lunar'];
</script>

<Diagram width={560} height={190} label="The string lunar with positions 1 to 5 above and minus 5 to minus 1 below. sub(2, 4) selects u, n and a.">
	<text class="t end" x="90" y="34">from the start</text>
	<text class="t end" x="90" y="134">from the end</text>
	{#each letters as letter, i (letter)}
		<text class="mid" x={140 + i * 80} y="34">{i + 1}</text>
		<rect class={i > 0 && i < 4 ? 'hot' : 'box'} x={100 + i * 80} y="48" width="80" height="60" />
		<text class="mid b {i > 0 && i < 4 ? 'ink' : ''}" x={140 + i * 80} y="86" style="font-size: 24px">{letter}</text>
		<text class="mid" x={140 + i * 80} y="134">{i - 5}</text>
	{/each}
	<path class="plain" d="M182 148V158H418V148" />
	<text class="mid" x="300" y="180">("lunar"):sub(2, 4) == "una"</text>
</Diagram>
