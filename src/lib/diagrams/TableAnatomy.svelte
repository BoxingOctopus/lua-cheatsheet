<script>
	import Diagram from '../Diagram.svelte';
</script>

<Diagram width={520} height={250} label="Two variables, planet and same, point to one table. The table has a list part with positions 1 and 2, and a key part with name and moons.">
	<text x="10" y="82">planet</text>
	<text x="10" y="172">same</text>
	<path class="line" d="M66 78 C110 78 110 112 160 116" />
	<path class="line" d="M50 168 C100 168 110 136 160 132" />
	<rect class="tint" x="166" y="10" width="344" height="230" rx="10" />
	<text class="t" x="186" y="36">List part: positions 1, 2, 3… with no gaps</text>
	{#each ['"first"', '"second"'] as value, i (value)}
		<text class="mid t" x={241 + i * 110} y="58">{i + 1}</text>
		<rect class="hot" x={186 + i * 110} y="64" width="110" height="36" />
		<text class="mid ink" x={241 + i * 110} y="87">{value}</text>
	{/each}
	<text class="t" x="186" y="134">Key part: any other key, in no fixed order</text>
	{#each [['name', '"Jupiter"'], ['moons', '95']] as [key, value], i (key)}
		<rect class="box" x="186" y={144 + i * 40} width="130" height="32" rx="4" />
		<text x="198" y={165 + i * 40}>{key}</text>
		<path class="line" d="M316 {160 + i * 40}H354" />
		<rect class="box" x="358" y={144 + i * 40} width="130" height="32" rx="4" />
		<text x="370" y={165 + i * 40}>{value}</text>
	{/each}
	{#snippet caption()}Assigning a table copies the reference, so <code>planet</code> and <code>same</code> are one table. Lua picks between the two parts for you: they only matter for speed and for what <code>#</code> counts.{/snippet}
</Diagram>
