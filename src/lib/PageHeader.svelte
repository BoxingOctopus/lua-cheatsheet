<script>
	// Page title inside the navy band. `large` is the home page's bigger logo.
	/** @type {{ title: string, large?: boolean, children: import('svelte').Snippet }} */
	let { title, large = false, children } = $props();
</script>

<header class="band">
	<div class="wrap band-head">
		<div class="band-text">
			<h1>{title}</h1>
			<p>{@render children()}</p>
		</div>
		<a class={['moon-plate', !large && 'small']} href="https://www.lua.org/" target="_blank" rel="noopener">
			<img src="/lua-logo.svg" alt="Lua, official site" width="128" height="128" />
		</a>
	</div>
</header>
