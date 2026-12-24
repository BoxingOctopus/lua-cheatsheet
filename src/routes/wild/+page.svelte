<script>
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sample from '#lib/Sample.svelte';
	import { resolve } from '$app/paths';

	const hosts = [
		{ name: 'neovim', title: 'Neovim', url: 'https://neovim.io/doc/user/lua.html', lua: 'LuaJIT, so the 5.1 language', text: 'Configuration and plugins. The editor’s API is under vim.' },
		{ name: 'redis', title: 'Redis', url: 'https://redis.io/docs/latest/develop/programmability/eval-intro/', lua: 'Lua 5.1', text: 'Scripts run on the server and nothing else runs in between, so a read followed by a write is safe. Lists start at 1 in KEYS and ARGV too.' },
		{ name: 'love', title: 'LÖVE', url: 'https://love2d.org/wiki/Main_Page', lua: 'LuaJIT, so the 5.1 language', text: '2D games. LÖVE calls your update and draw functions every frame.' },
		{ name: 'openresty', title: 'OpenResty', url: 'https://openresty.org/', lua: 'LuaJIT, so the 5.1 language', text: 'Request handling inside nginx. Each request runs in its own coroutine.' },
		{ name: 'pandoc', title: 'Pandoc', url: 'https://pandoc.org/lua-filters.html', lua: 'Lua 5.4', text: 'Change a document between reading and writing it. Name a function after an element and Pandoc calls it for each one.' }
	];
</script>

<Seo title="Lua in the Wild" description="Short Lua examples for Neovim, Redis, LÖVE, OpenResty and Pandoc, and which Lua version each one runs." />

<PageHeader title="In the Wild">
	You’ll mostly meet Lua inside something else, and the host picks the version. Check that first: many popular ones still run the 5.1 language, without integers or <code>//</code>. <a href={resolve('/versions')}>Versions</a> shows what’s missing.
</PageHeader>

<main id="main" class="wrap">
	{#each hosts as h (h.name)}
		<section class="section" id={h.name}>
			<div class="split">
				<div class="grid gap-2">
					<h2>{h.title}</h2>
					<p><strong>{h.lua}</strong></p>
					<p class="text-muted">{h.text}</p>
					<p><a href={h.url} target="_blank" rel="noopener">{h.title} documentation</a></p>
				</div>
				<Sample name={h.name} title={h.title} />
			</div>
		</section>
	{/each}
	<section class="section" id="luau">
		<h2>And Roblox?</h2>
		<p>Roblox uses Luau, a separate language that grew out of Lua 5.1. It adds types and keeps most of this cheat sheet working, but it leaves out <code>goto</code>, the bitwise operators and 64-bit integers. Its <a href="https://luau.org/compatibility" target="_blank" rel="noopener">compatibility page</a> has the full list.</p>
	</section>
</main>
