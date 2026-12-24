<script>
	import Diagram from '../Diagram.svelte';
	/** @type {Array<[string, string, string, boolean]>} */
	const parts = [
		['^', 'start of', 'string', false],
		['(%w+)', 'capture 1:', 'letters, digits', true],
		['%s*', 'any', 'spaces', false],
		['=', 'a literal', 'equals', false],
		['%s*', 'any', 'spaces', false],
		['(%d+)', 'capture 2:', 'digits', true],
		['$', 'end of', 'string', false]
	];
	const widths = [70, 130, 80, 80, 80, 130, 70];
	const x = (/** @type {number} */ i) => 10 + widths.slice(0, i).reduce((a, b) => a + b, 0);
</script>

<Diagram width={660} height={150} label="The pattern ^(%w+)%s*=%s*(%d+)$ split into its parts">
	{#each parts as [text, line1, line2, capture], i (i)}
		<rect class={capture ? 'hot' : 'box'} x={x(i)} y="14" width={widths[i]} height="56" />
		<text class="mid b {capture ? 'ink' : ''}" x={x(i) + widths[i] / 2} y="49" style="font-size: 20px">{text}</text>
		<text class="mid t" x={x(i) + widths[i] / 2} y="94">{line1}</text>
		<text class="mid t" x={x(i) + widths[i] / 2} y="112">{line2}</text>
	{/each}
	{#snippet caption()}On <code>"port = 8080"</code>, <code>match</code> returns <code>"port"</code> and <code>"8080"</code>. Lua patterns are smaller than regular expressions: there is no <code>|</code>, and <code>* + - ?</code> apply to a single character class, not to a group.{/snippet}
</Diagram>
