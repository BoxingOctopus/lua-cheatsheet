<script>
	import Diagram from '../Diagram.svelte';
	/** @type {Array<{ name: string, sub: string, fields: string[] }>} */
	const tables = [
		{ name: 'd', sub: 'the instance', fields: ['name = "Rex"'] },
		{ name: 'Dog', sub: 'the class', fields: ['new', 'speak'] },
		{ name: 'Animal', sub: 'the parent', fields: ['new', 'speak', 'rename'] }
	];
</script>

<Diagram width={740} height={250} label="d:rename is looked up in d, then in Dog through __index, then in Animal through __index, where it is found.">
	{#each tables as { name, sub, fields }, i (name)}
		<rect class="box" x={10 + i * 270} y="20" width="180" height="160" rx="8" />
		<text class="b" x={26 + i * 270} y="46" style="font-size: 15px">{name}</text>
		<text class="t end" x={176 + i * 270} y="46">{sub}</text>
		<path class="plain" d="M{10 + i * 270} 58H{190 + i * 270}" />
		{#each fields as field, j (field)}
			{#if field === 'rename'}<rect class="hot" x={18 + i * 270} y={68 + j * 34} width="164" height="28" rx="4" />{/if}
			<text class={field === 'rename' ? 'ink b' : ''} x={26 + i * 270} y={87 + j * 34}>{field}</text>
		{/each}
		{#if i < 2}
			<path class="line" d="M{190 + i * 270} 100H{276 + i * 270}" />
			<text class="mid" x={234 + i * 270} y="90">__index</text>
		{/if}
		<text class="mid t" x={100 + i * 270} y="206">{['1. not here', '2. not here', '3. found'][i]}</text>
	{/each}
	<text class="b" x="10" y="240">d:rename("Laika")</text>
	{#snippet caption()}Method lookup is just <code>__index</code> followed twice. <code>self</code> is still <code>d</code>, so <code>rename</code> changes the instance, not the class.{/snippet}
</Diagram>
