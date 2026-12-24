# lua-cheatsheet

The Lua language on a few pages, for Lua 5.5 and 5.4, with notes on 5.1 to 5.3 and LuaJIT:

- **Cheat Sheet** (`/`): syntax, tables, strings, patterns, modules, errors and files, with a live filter.
- **Metatables** (`/metatables`): key lookup, classes, inheritance, operators, weak tables.
- **Coroutines** (`/coroutines`): states, passing values, generators, a scheduler.
- **C API** (`/c-api`): the stack, embedding Lua, writing modules.
- **In the Wild** (`/wild`): Neovim, Redis, LÖVE, OpenResty and Pandoc, and which Lua each one runs.
- **Versions** (`/versions`): release history, a feature matrix, moving to 5.5.
- **Gotchas** (`/gotchas`): surprises for people coming from JavaScript and Python.

## Develop

Built with SvelteKit, Tailwind CSS 4 and [flowbite-svelte](https://flowbite-svelte.com/). Every page is prerendered
with `@sveltejs/adapter-static`.

```bash
npm install
npm run dev      # local dev server
npm run check    # type-check
npm run build    # static output in ./build (.vercel/output on Vercel)
```

## The Samples Are Tested

Every Lua sample is a file in `src/samples/`, and the text after each `-->` is its expected output. The reference tables
in `src/lib/tables.js` keep their output in the third column. One script runs all of them on Lua 5.1, 5.2, 5.3, 5.4, 5.5
and LuaJIT:

```bash
pip install -r scripts/requirements.txt
npm run samples
```

It fails if any output is wrong, and writes `src/lib/compat.json`, which the version tags and the matrix on `/versions`
are drawn from. Run it after changing a sample. CI runs it with `--check`, and also compiles and runs the C examples.

The short programs in `src/wild/` need their host application, so the script doesn't cover them.

## Layout

- `src/lib/sections.js`: what's on the cheat sheet, in order
- `src/lib/diagrams/`: one Svelte component per SVG diagram
- `src/app.css`: colours and type. The navy is the Lua logo's own `#000080`
- `scripts/og.mjs`: renders the social image and touch icon

## Deploy

Import the repo in Vercel. It detects SvelteKit and needs no settings. Set `SITE_URL` to use a custom domain in
canonical links and the sitemap; otherwise the production domain is used.

## License

[![CC BY-NC-SA 4.0](static/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

- **Code samples** are under the MIT license, so you can paste them anywhere, work included; see `LICENSE-MIT`. That
  covers the code shown on the pages: `src/samples/`, `src/wild/`, `src/c/`, the code in `src/lib/tables.js`, and the
  short snippets written directly in the pages.
- **Everything else**, including the text, diagrams and site code, is under
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); see `LICENSE`.
- **The Lua logo** isn't covered by either.

## Logo

The Lua logo is copyright © 1998 Lua.org, graphic design by Alexandre Nakonechnyj, used under
[its terms](https://www.lua.org/images/): keep the proportions, don't alter it, and link to lua.org. This SVG is from
[Devicon](https://devicon.dev/). This is an unofficial reference.

---

[A Boxing Octopus Creative Project](https://boxingoctop.us)
