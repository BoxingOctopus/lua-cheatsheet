<script>
	import Diagram from '../Diagram.svelte';
	const steps = [
		['package.loaded', 'already loaded?'],
		['package.preload', 'a registered loader?'],
		['package.path', 'geo/shapes.lua?'],
		['package.cpath', 'geo/shapes.so?']
	];
</script>

<Diagram width={740} height={230} label="require checks package.loaded, then package.preload, package.path and package.cpath. The first match is loaded, stored in package.loaded and returned. No match raises an error.">
	<text class="b" x="10" y="24">require("geo.shapes")</text>
	<path class="line" d="M85 34V56" />
	{#each steps as [name, question], i (name)}
		<rect class="box" x={10 + i * 180} y="60" width="150" height="60" rx="6" />
		<text class="mid b" x={85 + i * 180} y="86">{name}</text>
		<text class="mid t" x={85 + i * 180} y="106">{question}</text>
		{#if i < 3}
			<path class="line" d="M{160 + i * 180} 90H{186 + i * 180}" />
			<text class="mid t" x={175 + i * 180} y="82">no</text>
		{/if}
		{#if i > 0}<path class="line" d="M{85 + i * 180} 120V166" /><text class="t" x={93 + i * 180} y="148">yes</text>{/if}
	{/each}
	<text class="t" x="93" y="148">yes</text>
	<path class="line" d="M85 120V166" />
	<rect class="hot" x="10" y="170" width="150" height="46" rx="6" />
	<text class="mid ink" x="85" y="198">return it</text>
	<rect class="box" x="190" y="170" width="510" height="46" rx="6" />
	<text class="mid" x="445" y="198">run the file once, store the result</text>
	<path class="line" d="M190 193H164" />
	<path class="plain dash" d="M700 90H730V60" />
	<text class="t end" x="736" y="50">no: error</text>
	{#snippet caption()}The dot in a module name becomes a directory separator. Later calls get the stored value, so a module’s top-level code runs once. Clear <code>package.loaded["geo.shapes"]</code> to load it again.{/snippet}
</Diagram>
