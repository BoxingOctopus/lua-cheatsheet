<script>
	import { Button } from 'flowbite-svelte';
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

<div class="min-w-0 overflow-hidden rounded-lg border border-rule bg-code">
	<div class="flex items-center gap-2.5 border-b border-rule bg-surface py-1.5 pr-2 pl-4">
		<h3 class="mr-auto text-[15px]">{title ?? lang}</h3>
		<VersionTag {tag} />
		<Button color="alternative" size="xs" class="gap-1.5 px-2.5 py-1" onclick={copy} aria-label={`Copy ${title ?? 'code'}`}>
			{#if copied}<Check size={14} aria-hidden="true" /> Copied{:else}<Copy size={14} aria-hidden="true" /> Copy{/if}
		</Button>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre bind:this={pre} tabindex="0" class="m-0 overflow-x-auto px-4 py-3.5 text-[13px] leading-[1.65]" style="tab-size: 4"><code class="text-[13px]">{@html highlight(code.trimEnd(), lang)}</code></pre>
</div>
