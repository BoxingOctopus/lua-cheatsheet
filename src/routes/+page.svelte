<script>
	import About from '#lib/About.svelte';
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import StickyBar from '#lib/StickyBar.svelte';
	import FilterInput from '#lib/FilterInput.svelte';
	import SectionLinks from '#lib/SectionLinks.svelte';
	import SectionTitle from '#lib/SectionTitle.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import RefTable from '#lib/RefTable.svelte';
	import Sample from '#lib/Sample.svelte';
	import { about } from '#lib/about.js';
	import { sections } from '#lib/sections.js';
	import { sources } from '#lib/samples.js';
	import { resolve } from '$app/paths';

	let query = $state('');
	let term = $derived(query.trim().toLowerCase());

	const total = sections.reduce((n, s) => n + s.samples.length + (s.rows?.length ?? 0), 0);
	const has = (/** @type {string[]} */ ...texts) => texts.join(' ').replace(/<[^>]+>/g, '').toLowerCase().includes(term);

	// A match on the section's title keeps the whole section.
	let shown = $derived(
		sections.map((s) => {
			const all = !term || has(s.title);
			return {
				...s,
				rows: all ? (s.rows ?? []) : (s.rows ?? []).filter((r) => has(...r)),
				samples: all ? s.samples : s.samples.filter(([name, title]) => has(title, sources[name]))
			};
		})
	);
	let count = $derived(shown.reduce((n, s) => n + s.samples.length + s.rows.length, 0));

	const links = /** @type {Array<[string, string]>} */ ([['what-and-why', 'What & why'], ['run', 'Run it'], ...sections.map((s) => [s.id, s.title])]);
	const install = `# macOS
brew install lua luarocks

# Debian and Ubuntu
sudo apt install lua5.4 luarocks`;
	const run = `lua                     # interactive prompt
lua script.lua one two  # run a file; arg[1] is "one"
lua -e 'print(1 + 1)'   # run a string
lua -i script.lua       # run a file, then stay in the prompt
luac -p script.lua      # check syntax only
luarocks install lpeg   # install a package`;
</script>

<Seo title="Lua Cheat Sheet" description="Lua syntax, tables, strings, patterns, metatables, coroutines and the C API, with diagrams and code samples tested on Lua 5.1 to 5.5 and LuaJIT." />

<PageHeader title="Lua Cheat Sheet" large>
	The whole language on a few pages, written for Lua 5.5 and 5.4. Highlighted output is what the code really printed when it was run. A tag such as <code>5.3+</code> marks anything that needs a newer Lua than 5.1.
</PageHeader>

<StickyBar>
	<FilterInput bind:value={query} placeholder="Filter, for example gsub, sort, nil" label="Filter the cheat sheet" count={term ? `${count} of ${total}` : `${total} entries`} />
	<SectionLinks {links} />
</StickyBar>

<main id="main" class="wrap">
	<section class="section" id="what-and-why" hidden={term !== ''}>
		<SectionTitle title={about.title} index={0} total={links.length} />
		<About />
	</section>

	<section class="section" id="run" hidden={term !== ''}>
		<SectionTitle title="Run it" index={1} total={links.length} />
		<p class="intro"><i>Lua</i> is Portuguese for <i>moon</i>. The language comes from PUC-Rio, the Catholic university in Rio de Janeiro, and it’s a name rather than an acronym, so it isn’t written LUA.</p>
		<div class="cards">
			<CodeBlock title="Install" lang="shell" code={install} />
			<CodeBlock title="Command line" lang="shell" code={run} />
		</div>
	</section>

	{#each shown as s, i (s.id)}
		<section class="section" id={s.id} hidden={s.rows.length + s.samples.length === 0}>
			<SectionTitle title={s.title} index={i + 2} total={links.length} />
			{#if s.intro}<p class="intro">{@html s.intro}</p>{/if}
			{#if s.diagram && !term}<s.diagram />{/if}
			{#if s.rows.length}<RefTable rows={s.rows} />{/if}
			{#if s.samples.length}
				<div class="cards">
					{#each s.samples as [name, title, wide] (name)}
						<div class={{ wide }}><Sample {name} {title} /></div>
					{/each}
				</div>
			{/if}
		</section>
	{/each}

	{#if count === 0}<p class="pt-10 text-muted">Nothing matches “{query}”. Try a function name or a keyword.</p>{/if}

	{#if !term}
		<p class="pt-12">Next: <a href={resolve('/metatables')}>Metatables</a>, where objects and operator overloading come from. The <a href="https://www.lua.org/manual/5.5/" target="_blank" rel="noopener">reference manual</a> has everything else.</p>
	{/if}
</main>
