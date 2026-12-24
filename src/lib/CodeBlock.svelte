<script>
	import { Copy, Check } from '@lucide/svelte';
	import { copyText } from './copy.js';
	import { highlight } from './highlight.js';
	import VersionTag from './VersionTag.svelte';

	/** @type {{ code: string, lang?: string, title?: string, tag?: string }} */
	let { code, lang = 'lua', title, tag = '' } = $props();
	/** @type {HTMLPreElement | undefined} */
	let pre = $state();
	let copied = $state(false);

	async function copy() {
		if (await copyText(code.trimEnd(), pre)) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<div class="card">
	<div class="card-head">
		<h3>{title ?? lang}</h3>
		<span class="self-center"><VersionTag {tag} /></span>
		<button type="button" class="copy" onclick={copy} aria-label={copied ? 'Copied' : `Copy ${title ?? 'code'}`}>
			{#if copied}<Check size={15} aria-hidden="true" /> Copied{:else}<Copy size={15} aria-hidden="true" /> Copy{/if}
		</button>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre bind:this={pre} tabindex="0" class="code"><code>{@html highlight(code.trimEnd(), lang)}</code></pre>
</div>
