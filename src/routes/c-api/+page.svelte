<script>
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sample from '#lib/Sample.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Callout from '#lib/Callout.svelte';
	import Embedding from '#lib/diagrams/Embedding.svelte';
	import CStack from '#lib/diagrams/CStack.svelte';
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';

	const calls = [
		['lua_pushinteger, lua_pushnumber, lua_pushstring, lua_pushboolean, lua_pushnil', 'Push a C value', '+1'],
		['lua_tointeger, lua_tonumber, lua_tostring, lua_toboolean', 'Read a value without removing it', '0'],
		['luaL_checkinteger, luaL_checknumber, luaL_checkstring', 'Read an argument, or raise a clear error', '0'],
		['luaL_optinteger, luaL_optstring', 'The same, with a default', '0'],
		['lua_getfield(L, i, "k")', 'Push t.k, where t is at position i', '+1'],
		['lua_setfield(L, i, "k")', 'Pop a value and store it in t.k', '-1'],
		['lua_geti, lua_seti', 'The same for list positions (5.3+)', '+1 / -1'],
		['lua_newtable(L)', 'Push an empty table', '+1'],
		['lua_gettop(L)', 'How many values are on the stack', '0'],
		['lua_settop(L, n), lua_pop(L, n)', 'Cut to n values, or drop n', ''],
		['luaL_ref, luaL_unref', 'Keep a Lua value alive from C', '-1 / 0'],
		['luaL_error(L, "bad %s", s)', 'Raise an error. Doesn’t return', '']
	];
	const build = `cc host.c -I/usr/include/lua5.4 -llua5.4 -o host

# A module: a shared library that require can find
cc -shared -fPIC -I/usr/include/lua5.4 vec.c -o vec.so
lua5.4 -e 'print(require("vec").sum{1, 2, 3})'   # 6.0`;
</script>

<Seo title="C API" description="Embed Lua in a C program and write C modules: the stack explained with diagrams, and three complete examples." />

<PageHeader title="C API">
	Lua is a C library first and a command second. You can run scripts from your program, or write C functions that scripts call. Both sides trade values over a stack.
</PageHeader>

<main id="main" class="wrap">
	<section class="section" id="embed">
		<h2>Call Lua from C</h2>
		<Embedding />
		<Sample name="host.c" title="host.c" />
		<CStack />
	</section>
	<section class="section" id="module">
		<h2>Call C from Lua</h2>
		<p class="intro">Arguments arrive at positions 1, 2, 3. Push the results and return how many there are.</p>
		<Sample name="vec.c" title="vec.c" />
		<CodeBlock title="Build on Debian or Ubuntu" lang="shell" code={build} />
		<Callout><p>On macOS, build modules with <code>-undefined dynamic_lookup</code>. Don’t link a module against the Lua library itself, because the program that loads it already has one.</p></Callout>
	</section>
	<section class="section" id="userdata">
		<h2>Give scripts a C object</h2>
		<p class="intro">Full userdata is memory that Lua owns and frees. The metatable gives it methods and a type to check. This one needs Lua 5.4 or later.</p>
		<Sample name="counter.c" title="counter.c" />
	</section>
	<section class="section" id="calls">
		<h2>Everyday calls</h2>
		<div class="ref">
			<Table>
				<TableHead><TableHeadCell>Function</TableHeadCell><TableHeadCell>What it does</TableHeadCell><TableHeadCell>Stack</TableHeadCell></TableHead>
				<TableBody>
					{#each calls as [name, what, effect] (name)}
						<TableBodyRow><TableBodyCell class="w-[46%]"><code>{name}</code></TableBodyCell><TableBodyCell>{what}</TableBodyCell><TableBodyCell class="font-mono whitespace-nowrap">{effect}</TableBodyCell></TableBodyRow>
					{/each}
				</TableBody>
			</Table>
		</div>
		<Callout kind="warn"><p>An error outside <code>lua_pcall</code> ends your whole program. Run every script through <code>lua_pcall</code> or <code>luaL_dostring</code>.</p></Callout>
	</section>
</main>
