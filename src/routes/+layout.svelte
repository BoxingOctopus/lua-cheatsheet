<script>
	import '../app.css';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ThemeProvider, Navbar, NavBrand, Button, Dropdown, DropdownItem, Footer } from 'flowbite-svelte';
	import { Menu, X } from '@lucide/svelte';
	import ThemeToggle from '#lib/ThemeToggle.svelte';
	import { theme } from '#lib/flowbite-theme.js';
	import { pages } from '#lib/site.js';

	let { children } = $props();
	let menuOpen = $state(false);

	const license = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
	const mit = 'https://github.com/BoxingOctopus/lua-cheatsheet/blob/main/LICENSE-MIT';
	const links = pages.map(([path, label]) => ({ href: resolve(path), label }));
	const onNavy = 'border-white/30 bg-transparent text-white hover:bg-white/15 hover:text-white dark:border-white/30 dark:bg-transparent dark:text-white dark:hover:bg-white/15';
</script>

<ThemeProvider {theme}>
	<!-- Arrowhead shared by every diagram (marker-end: url(#arrow) in app.css). -->
	<svg width="0" height="0" class="absolute" aria-hidden="true">
		<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
			<path d="M0 0L10 5L0 10z" fill="var(--accent)" />
		</marker>
	</svg>

	<div class="band">
		<Navbar fluid class="wrap bg-transparent px-5 py-3 sm:px-5 dark:bg-transparent" aria-label="Site">
			<NavBrand href={resolve('/')} class="text-white no-underline">
				<span class="font-display text-[15px] font-medium">Lua Cheat Sheet</span>
			</NavBrand>
			<div class="flex items-center gap-2">
				<div class="mr-3 hidden items-center gap-5 lg:flex">
					{#each links.slice(1) as link (link.href)}
						<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined} class="text-[15px] text-white underline-offset-8 hover:underline aria-[current=page]:text-moon aria-[current=page]:underline">{link.label}</a>
					{/each}
				</div>
				<ThemeToggle />
				<div class="lg:hidden">
					<Button color="alternative" size="xs" class="p-2 {onNavy}" aria-label="Menu" title="Menu" aria-haspopup="menu" aria-expanded={menuOpen}>
						{#if menuOpen}<X size={18} aria-hidden="true" />{:else}<Menu size={18} aria-hidden="true" />{/if}
					</Button>
					<Dropdown bind:isOpen={menuOpen} simple placement="bottom-end" activeUrl={page.url.pathname} class="z-50 w-48">
						{#each links as link (link.href)}
							<DropdownItem href={link.href} classes={{ active: 'font-semibold' }} onclick={() => (menuOpen = false)}>{link.label}</DropdownItem>
						{/each}
					</Dropdown>
				</div>
			</div>
		</Navbar>
	</div>

	{@render children()}

	<Footer class="mt-16 rounded-none border-t border-rule bg-transparent px-0 py-6 text-sm text-muted shadow-none md:block md:px-0 md:py-6 dark:border-rule dark:bg-transparent">
		<div class="wrap grid gap-1.5">
			<p><a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a></p>
			<div class="flex flex-wrap items-center gap-x-4 gap-y-2 py-1.5">
				<a class="shrink-0" href={license} target="_blank" rel="license noopener"><img src="/cc-by-nc-sa.svg" alt="Creative Commons BY-NC-SA 4.0" width="120" height="42" /></a>
				<p>This guide is licensed under <a href={license} target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>. Code samples: <a href={mit} target="_blank" rel="license noopener">MIT</a>. The Lua logo isn’t covered by either license.</p>
			</div>
			<p>An unofficial reference, not affiliated with <a href="https://www.lua.org/" target="_blank" rel="noopener">Lua.org</a> or PUC-Rio. Lua logo copyright © 1998 Lua.org, graphic design by Alexandre Nakonechnyj.</p>
		</div>
	</Footer>
</ThemeProvider>
