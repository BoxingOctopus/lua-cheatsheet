<script>
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sample from '#lib/Sample.svelte';
	import Callout from '#lib/Callout.svelte';
	import IndexLookup from '#lib/diagrams/IndexLookup.svelte';
	import ClassChain from '#lib/diagrams/ClassChain.svelte';
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';

	const events = [
		['__index', 'Reading a key the table doesn’t have'],
		['__newindex', 'Writing a key the table doesn’t have'],
		['__call', 'Calling the table like a function'],
		['__tostring, __name', 'tostring and print'],
		['__len', 'The # operator'],
		['__eq, __lt, __le', '==, < and <=. The others are derived: ~=, > and >='],
		['__add, __sub, __mul, __div, __mod, __pow, __unm', 'Arithmetic'],
		['__idiv, __band, __bor, __bxor, __shl, __shr, __bnot', 'Floor division and bitwise operators (5.3+)'],
		['__concat', 'The .. operator'],
		['__pairs', 'pairs (5.2+)'],
		['__close', 'A <close> variable going out of scope (5.4+)'],
		['__gc', 'The table being garbage collected (5.2+)'],
		['__mode', 'Weak keys "k", weak values "v", or both "kv"'],
		['__metatable', 'Hides the metatable from getmetatable and locks it']
	];
</script>

<Seo title="Metatables" description="How Lua metatables work: __index lookup, classes, inheritance, operators, proxies and weak tables, with diagrams." />

<PageHeader title="Metatables">
	A metatable is a plain table that tells Lua what to do when an operation on another table would fail. Classes, inheritance, operators and read-only tables are all built from it.
</PageHeader>

<main id="main" class="wrap">
	<section class="section" id="lookup">
		<h2>How a key is looked up</h2>
		<IndexLookup />
		<div class="cards">
			<Sample name="meta-default" title="Compute missing values" />
			<Sample name="meta-readonly" title="Read-only table" />
		</div>
	</section>

	<section class="section" id="classes">
		<h2>Classes</h2>
		<p class="intro">Lua has no class keyword. A class is a table of methods, and instances find those methods through <code>__index</code>.</p>
		<Sample name="meta-class" title="A class" />
		<Sample name="meta-inherit" title="Inheritance" />
		<ClassChain />
		<Callout><p>The usual bug is forgetting <code>Dog.__index = Dog</code>. Methods then come back as nil, and calling one fails with “attempt to call a nil value”.</p></Callout>
	</section>

	<section class="section" id="operators">
		<h2>Operators</h2>
		<Sample name="meta-basic" title="A 2D vector" />
	</section>

	<section class="section" id="weak">
		<h2>Weak tables</h2>
		<p class="intro">Useful for caches and for attaching data to objects you don’t own, without keeping them alive.</p>
		<Sample name="meta-weak" title="A cache that cleans up after itself" />
	</section>

	<section class="section" id="events">
		<h2>Every metamethod</h2>
		<div class="ref">
			<Table>
				<TableHead><TableHeadCell>Field</TableHeadCell><TableHeadCell>Used for</TableHeadCell></TableHead>
				<TableBody>
					{#each events as [name, what] (name)}
						<TableBodyRow><TableBodyCell class="w-[46%]"><code>{name}</code></TableBodyCell><TableBodyCell>{what}</TableBodyCell></TableBodyRow>
					{/each}
				</TableBody>
			</Table>
		</div>
	</section>
</main>
