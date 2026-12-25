// The "what and why" section on the home page. Trusted, hand-written HTML.
export const about = {
	title: 'What is Lua, and why use it?',
	what: 'Lua is a small scripting language made to live inside other programs. The whole thing is a few hundred kilobytes, written in C, so games, editors and servers build it in and let you change how they behave without recompiling them.',
	why: [
		'<strong>It’s where you already are.</strong> Neovim, Redis, World of Warcraft and nginx (through OpenResty) are all scripted in it, and Roblox has its own version, Luau.',
		'<strong>There isn’t much to learn.</strong> One data structure, the table, does the work of arrays, maps, objects and modules.',
		'<strong>It’s easy to embed.</strong> A C program can start Lua, hand it functions and run a script in a dozen lines.',
		'<strong>It’s quick for a scripting language.</strong> And LuaJIT, a separate version, is a lot quicker still.'
	],
	not: [
		'<strong>It’s a program of its own.</strong> The standard library is thin on purpose: no HTTP, no JSON. <a href="https://python.cheatsheets.boxingoctopus.io">Python</a> has both, and most other things.',
		'<strong>It’s a big codebase with a team.</strong> Lua won’t check types, and a forgotten <code>local</code> makes a global. <a href="https://typescript.cheatsheets.boxingoctopus.io">TypeScript</a> and <a href="https://golang.cheatsheets.boxingoctopus.io">Go</a> catch more.',
		'<strong>It has to run on every Lua.</strong> Versions 5.1 to 5.5 and LuaJIT all differ. Find out which one your program has, and write for that.'
	]
};
