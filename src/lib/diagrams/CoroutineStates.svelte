<script>
	import Diagram from '../Diagram.svelte';
</script>

<Diagram width={700} height={280} label="Coroutine states. create gives a suspended coroutine. resume makes it running, yield suspends it again. It is normal while a coroutine it resumed is running. Returning, an error or close makes it dead.">
	<text class="mid" x="110" y="24">coroutine.create(f)</text>
	<path class="line" d="M110 32V66" />
	{#each [['suspended', 30, 70, true], ['running', 290, 70, true], ['normal', 540, 70, false], ['dead', 290, 210, false]] as [name, x, y, hot] (name)}
		<rect class={hot ? 'hot' : 'box'} x={+x} y={+y} width="150" height="60" rx="30" />
		<text class="mid b {hot ? 'ink' : ''}" x={+x + 75} y={+y + 35}>{name}</text>
	{/each}
	<path class="line" d="M180 88H290" /><text class="mid" x="235" y="80">resume</text>
	<path class="line" d="M290 112H180" /><text class="mid" x="235" y="130">yield</text>
	<path class="line" d="M440 88H540" /><text class="mid t" x="490" y="66">resumes</text><text class="mid t" x="490" y="81">another</text>
	<path class="line" d="M540 112H440" /><text class="mid t" x="490" y="130">it stops</text>
	<path class="line" d="M365 130V206" /><text class="t" x="374" y="172">returns, or raises an error</text>
	<path class="line" d="M105 130C105 240 200 240 286 240" /><text class="t" x="130" y="258">coroutine.close</text>
</Diagram>
