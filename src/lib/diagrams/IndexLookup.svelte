<script>
	import Diagram from '../Diagram.svelte';
</script>

<Diagram width={740} height={270} label="Reading t.key: if t has the key, use its value. Otherwise look at __index in the metatable: if missing the result is nil, if it is a function call it, if it is a table look the key up there.">
	<text class="b" x="10" y="54">t.key</text>
	<path class="line" d="M54 49H86" />
	<rect class="box" x="90" y="24" width="160" height="52" rx="6" />
	<text class="mid" x="170" y="55">t has key?</text>
	<path class="line" d="M170 76V126" /><text class="t" x="178" y="106">yes</text>
	<rect class="hot" x="90" y="130" width="160" height="46" rx="6" />
	<text class="mid ink" x="170" y="158">its value</text>

	<path class="line" d="M250 50H316" /><text class="t mid" x="282" y="42">no</text>
	<rect class="box" x="320" y="24" width="190" height="52" rx="6" />
	<text class="mid" x="415" y="47">metatable has</text>
	<text class="mid b" x="415" y="65">__index?</text>
	<path class="line" d="M415 76V126" /><text class="t" x="423" y="106">no</text>
	<rect class="hot" x="335" y="130" width="160" height="46" rx="6" />
	<text class="mid ink" x="415" y="158">nil</text>

	<path class="line" d="M510 50H566" /><text class="t mid" x="536" y="42">yes</text>
	<rect class="box" x="570" y="24" width="160" height="52" rx="6" />
	<text class="mid" x="650" y="55">what is it?</text>
	<path class="line" d="M620 76V126" /><text class="t end" x="612" y="106">function</text>
	<rect class="hot" x="540" y="130" width="120" height="46" rx="6" />
	<text class="mid ink" x="600" y="158">call f(t, key)</text>
	<path class="plain" d="M700 76V230H64" /><text class="t end" x="692" y="106">table</text>
	<path class="line" d="M64 230V60" />
	<text class="t" x="230" y="250">start again, with that table in place of t</text>
	{#snippet caption()}Writes use <code>__newindex</code> in the same way, and also only when the key is missing. <code>rawget</code> and <code>rawset</code> skip all of this.{/snippet}
</Diagram>
