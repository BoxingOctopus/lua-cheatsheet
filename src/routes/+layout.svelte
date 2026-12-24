<script>
	import '../app.css';
	import { resolve } from '$app/paths';
	import { ThemeProvider } from 'flowbite-svelte';
	import SiteHeader from '#lib/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.js';
	import { pages, siteName } from '#lib/site.js';

	let { children } = $props();

	const links = pages.slice(1).map(([path, label]) => ({ href: resolve(path), label }));
</script>

<ThemeProvider {theme}>
	<div class="site">
		<a class="skip-link" href="#main">Skip to content</a>

		<!-- Arrowhead shared by every diagram (marker-end: url(#arrow) in app.css). -->
		<svg width="0" height="0" class="absolute" aria-hidden="true">
			<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
				<path d="M0 0L10 5L0 10z" fill="var(--accent)" />
			</marker>
		</svg>

		<SiteHeader name={siteName} {links} />

		{@render children()}

		<footer class="site-footer">
			<div class="wrap">
				<div>
					<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">
						<img src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA 4.0" width="100" height="35" />
					</a>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>, except for the Lua logo.
						Code samples: <a href="/LICENSE-MIT.txt" target="_blank" rel="noopener">MIT</a>.
					</p>
				</div>
				<p class="trademark">
					An unofficial reference, not affiliated with <a href="https://www.lua.org/" target="_blank" rel="noopener">Lua.org</a> or PUC-Rio.
					Lua logo copyright © 1998 Lua.org, graphic design by Alexandre Nakonechnyj.
				</p>
			</div>
		</footer>
	</div>
</ThemeProvider>
