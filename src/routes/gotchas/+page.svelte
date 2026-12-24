<script>
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sample from '#lib/Sample.svelte';
	import Holes from '#lib/diagrams/Holes.svelte';
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';

	const phrasebook = [
		['!=', '!=', '~='],
		['x += 1', 'x += 1', 'x = x + 1'],
		['a ? b : c', 'b if a else c', 'a and b or c'],
		['a ?? b', 'b if a is None else a', 'if a == nil then a = b end'],
		['arr.length', 'len(arr)', '#arr'],
		['arr.push(x)', 'arr.append(x)', 'arr[#arr + 1] = x'],
		['arr[0]', 'arr[0]', 'arr[1]'],
		['`${a}-${b}`', 'f"{a}-{b}"', 'a .. "-" .. b'],
		['for (const x of arr)', 'for x in arr:', 'for _, x in ipairs(arr) do'],
		['try { } catch (e) { }', 'try: / except:', 'local ok, e = pcall(f)'],
		['continue', 'continue', 'goto continue'],
		['// note', '# note', '-- note']
	];
	const gotchas = [
		['g-index', 'Counting starts at 1'],
		['g-tablekeys', 't.key is not t[key]'],
		['g-colon', 'Dot or colon'],
		['g-ternary', 'and/or with a false value'],
		['g-numbers', 'Integers, floats and strings'],
		['g-truncate', 'Only the last call keeps all its results'],
		['g-remove', 'Removing while looping']
	];
</script>

<Seo title="Lua Gotchas" description="The Lua surprises that catch people coming from JavaScript and Python, each with a tested example." />

<PageHeader title="Gotchas">
	Lua looks familiar enough to trip you up. These are the surprises that cost the most time if you’re coming from JavaScript or Python.
</PageHeader>

<main id="main" class="wrap">
	<section class="section" id="phrasebook">
		<h2>Phrasebook</h2>
		<Table>
			<TableHead><TableHeadCell>JavaScript</TableHeadCell><TableHeadCell>Python</TableHeadCell><TableHeadCell>Lua</TableHeadCell></TableHead>
			<TableBody>
				{#each phrasebook as [js, py, lua] (lua)}
					<TableBodyRow>
						<TableBodyCell><code class="!bg-transparent !p-0">{js}</code></TableBodyCell>
						<TableBodyCell><code class="!bg-transparent !p-0">{py}</code></TableBodyCell>
						<TableBodyCell><span class="result">{lua}</span></TableBodyCell>
					</TableBodyRow>
				{/each}
			</TableBody>
		</Table>
	</section>

	<section class="section" id="holes">
		<h2>Lists with nil in them</h2>
		<Holes />
		<Sample name="g-holes" title="Keep lists free of nil" />
	</section>

	<section class="section" id="more">
		<h2>The rest</h2>
		<div class="cards">
			{#each gotchas as [name, title] (name)}<Sample {name} {title} />{/each}
		</div>
	</section>
</main>
