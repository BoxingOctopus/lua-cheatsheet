<script>
	// A tested sample from src/samples, with a tag when it doesn't run on every Lua version.
	import CodeBlock from './CodeBlock.svelte';
	import { sources } from './samples.js';
	import { sampleTag } from './versions.js';

	/** @type {{ name: string, title: string }} */
	let { name, title } = $props();
</script>

<CodeBlock {title} code={sources[name]} lang={name.endsWith('.c') ? 'c' : 'lua'} tag={sampleTag(name)} />
