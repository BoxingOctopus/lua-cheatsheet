<script>
	import Diagram from '../Diagram.svelte';
	/** @type {Array<[number, string, string]>} */
	const releases = [
		[1994.5, '1.1', 'first public'],
		[2000.8, '4.0', 'for loops'],
		[2003.3, '5.0', 'coroutines'],
		[2006.1, '5.1', 'modules'],
		[2011.96, '5.2', 'goto, _ENV'],
		[2015.0, '5.3', 'integers'],
		[2020.5, '5.4', 'const, close'],
		[2025.97, '5.5', 'global']
	];
	const x = (/** @type {number} */ year) => 40 + (year - 1994) * 25;
</script>

<Diagram width={900} height={220} label="Lua releases from 1.1 in 1994 to 5.5 in 2025. LuaJIT and Luau both branch off from 5.1.">
	<path class="plain" d="M{x(1994.5)} 80H{x(2027)}" />
	{#each releases as [year, version, what] (version)}
		<circle class={version === '5.5' ? 'solid' : 'hot'} cx={x(year)} cy="80" r="11" />
		<text class="mid b" x={x(year)} y="54" style="font-size: 17px">{version}</text>
		<text class="mid t" x={x(year)} y="28">{Math.floor(year)}</text>
		<text class="mid t" x={x(year)} y="112">{what}</text>
	{/each}
	<path class="line" d="M{x(2006.1)} 122V160H{x(2008)}" />
	<text class="b" x={x(2008) + 8} y="164">LuaJIT</text><text class="t" x={x(2008) + 62} y="164">5.1 plus a compiler and FFI</text>
	<path class="line" d="M{x(2006.1)} 160V196H{x(2008)}" />
	<text class="b" x={x(2008) + 8} y="200">Luau</text><text class="t" x={x(2008) + 48} y="200">Roblox’s 5.1 with types</text>
</Diagram>
