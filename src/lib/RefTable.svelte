<script>
	// Reference table: code (click to copy), what it does, and the tested output.
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
	import { copyText } from './copy.js';
	import { highlight } from './highlight.js';
	import { rowTag } from './versions.js';
	import VersionTag from './VersionTag.svelte';

	/** @type {{ rows: string[][] }} */
	let { rows } = $props();
	let copied = $state('');
	let hasOutput = $derived(rows.some((r) => r[2]));

	/** @type {Record<string, HTMLElement>} */
	let cells = $state({});

	/** @param {string} code */
	async function copy(code) {
		if (await copyText(code, cells[code])) {
			copied = code;
			setTimeout(() => copied === code && (copied = ''), 1200);
		}
	}
</script>

<div class="ref">
	<Table>
		<TableHead>
			<TableHeadCell>Code</TableHeadCell>
			{#if hasOutput}<TableHeadCell>Prints</TableHeadCell>{/if}
			<TableHeadCell>What it does</TableHeadCell>
		</TableHead>
		<TableBody>
			{#each rows as [code, desc, output] (code)}
				<TableBodyRow>
					<TableBodyCell class="code w-[42%]" title="Copy" onclick={() => copy(code)}><code bind:this={cells[code]}>{@html highlight(code, 'lua')}</code>{#if copied === code}<span class="ml-2 text-xs text-accent" role="status">Copied</span>{/if}</TableBodyCell>
					{#if hasOutput}<TableBodyCell class="w-[22%]">{#if output}<span class="result">{output}</span>{/if}</TableBodyCell>{/if}
					<TableBodyCell class="desc">{@html desc}{' '}<VersionTag tag={rowTag(code)} /></TableBodyCell>
				</TableBodyRow>
			{/each}
		</TableBody>
	</Table>
</div>
