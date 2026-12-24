<script>
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sample from '#lib/Sample.svelte';
	import Timeline from '#lib/diagrams/Timeline.svelte';
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
	import { Check } from '@lucide/svelte';
	import { tables } from '#lib/tables.js';
	import { versions, runsOn } from '#lib/versions.js';
	import { highlight } from '#lib/highlight.js';

	const label = (/** @type {string} */ v) => (v === 'JIT' ? 'LuaJIT' : v);
</script>

<Seo title="Lua Versions" description="Which features work in Lua 5.1, 5.2, 5.3, 5.4, 5.5 and LuaJIT, and how to move code between them." />

<PageHeader title="Versions">
	Each 5.x release can break code written for the last one, which is why so many programs stay on an old version. The current release is 5.5.1, from August 2026. Lua 5.4.9 is the final 5.4.
</PageHeader>

<main id="main" class="wrap">
	<section class="section" id="timeline">
		<h2>Release history</h2>
		<Timeline />
	</section>

	<section class="section" id="matrix">
		<h2>What works where</h2>
		<p class="intro">Each row was tested by running it on all six.</p>
		<div class="matrix">
			<Table>
				<TableHead>
					<TableHeadCell>Feature</TableHeadCell>
					{#each versions as v (v)}<TableHeadCell class="px-2">{label(v)}</TableHeadCell>{/each}
				</TableHead>
				<TableBody>
					{#each tables.features as [code, desc] (code)}
						<TableBodyRow>
							<TableBodyCell class="min-w-[260px]"><code class="!bg-transparent !p-0">{@html highlight(code, 'lua')}</code><div class="text-sm text-muted">{@html desc}</div></TableBodyCell>
							{#each versions as v (v)}
								<TableBodyCell class="px-2">
									{#if runsOn(code, v)}<Check size={18} strokeWidth={3} class="mx-auto text-accent max-sm:hidden" aria-label="Yes" /><span class="result sm:hidden">{v}</span>{:else}<span class="sr-only">No</span>{/if}
								</TableBodyCell>
							{/each}
						</TableBodyRow>
					{/each}
				</TableBody>
			</Table>
		</div>
	</section>

	<section class="section" id="upgrade">
		<h2>Moving from 5.4 to 5.5</h2>
		<ul class="grid max-w-[68ch] list-disc gap-2 pl-5">
			<li>You can’t assign to a <code>for</code> loop’s control variable any more. Copy it into a local first.</li>
			<li><code>global</code> now starts a declaration. Avoid it as a variable name.</li>
			<li>Floats print with enough digits to read back exactly, so <code>print(0.1 + 0.2)</code> shows <code>0.30000000000000004</code>, where 5.4 shows <code>0.3</code>. Use <code>string.format</code> where the text matters.</li>
			<li>Compiled bytecode doesn’t carry over between versions. Ship source, or recompile.</li>
		</ul>
		<Sample name="globals55" title="Declared globals" />
		<Sample name="varargs55" title="Named varargs" />
	</section>

	<section class="section" id="compat">
		<h2>One file for every version</h2>
		<Sample name="compat" title="Compatibility lines" />
	</section>

	<p class="pt-10 text-sm text-muted">Release dates are from <a href="https://www.lua.org/versions.html" target="_blank" rel="noopener">lua.org’s version history</a>.</p>
</main>
