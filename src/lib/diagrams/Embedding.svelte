<script>
	import Diagram from '../Diagram.svelte';
</script>

<Diagram width={700} height={170} label="Your C program and Lua code talk through a lua_State, which holds the stack, the globals and the registry">
	<rect class="box" x="10" y="40" width="170" height="90" rx="8" /><text class="mid b" x="95" y="80">your program</text><text class="mid t" x="95" y="102">C or C++</text>
	<rect class="hot" x="265" y="20" width="170" height="130" rx="8" /><text class="mid b ink" x="350" y="52">lua_State</text>
	<text class="mid ink" x="350" y="82">stack</text><text class="mid ink" x="350" y="104">globals</text><text class="mid ink" x="350" y="126">registry</text>
	<rect class="box" x="520" y="40" width="170" height="90" rx="8" /><text class="mid b" x="605" y="80">Lua code</text><text class="mid t" x="605" y="102">scripts, config, plugins</text>
	<path class="line" d="M180 70H261" /><text class="mid" x="221" y="62">pcall</text>
	<path class="line" d="M261 104H184" /><text class="mid t" x="221" y="122">results</text>
	<path class="line" d="M520 104H439" /><text class="mid t" x="479" y="122">C calls</text>
	<path class="line" d="M435 70H516" /><text class="mid t" x="479" y="62">runs</text>
</Diagram>
