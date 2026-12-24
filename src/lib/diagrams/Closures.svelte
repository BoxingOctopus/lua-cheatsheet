<script>
	import Diagram from '../Diagram.svelte';
</script>

<Diagram width={640} height={180} label="Two calls to counter return two functions, a and b. They share code but each has its own n: 2 for a and 1 for b.">
	<rect class="hot" x="10" y="62" width="130" height="50" rx="6" />
	<text class="mid ink" x="75" y="92">counter()</text>
	{#each [['a', 2, 14], ['b', 1, 100]] as [name, n, y] (name)}
		<path class="line" d="M140 87C180 87 170 {+y + 30} 216 {+y + 30}" />
		<rect class="box" x="220" {y} width="170" height="60" rx="6" />
		<text class="b" x="236" y={+y + 26}>{name}</text>
		<text class="t" x="236" y={+y + 46}>the returned function</text>
		<path class="line" d="M390 {+y + 30}H456" />
		<rect class="box" x="460" {y} width="170" height="60" rx="6" />
		<text class="b" x="476" y={+y + 26}>n = {n}</text>
		<text class="t" x="476" y={+y + 46}>its own upvalue</text>
	{/each}
	{#snippet caption()}Every call to <code>counter</code> makes a fresh <code>n</code>. It stays alive as long as the function that uses it.{/snippet}
</Diagram>
