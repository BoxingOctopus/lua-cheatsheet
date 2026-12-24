// Tiny syntax highlighter for Lua, C and shell. Returns HTML: the input is escaped, then wrapped
// in <span class="hl-…"> tokens. Token classes: kw (keyword), fn (call), str, num, op, com
// (comment) and res (`--> output` in a Lua sample).

/** @param {string} s */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const NAME = /[A-Za-z_]\w*/y;
const LUA_WORDS = 'and break do else elseif end false for function goto if in local nil not or repeat return then true until while';
const C_WORDS = 'static const struct typedef return if else for while do sizeof int void char double long NULL lua_State lua_Integer lua_Number luaL_Reg';

/** @type {Record<string, { words: Set<string>, rules: Array<[RegExp, string]> }>} */
const languages = {
	lua: {
		words: new Set(LUA_WORDS.split(' ')),
		rules: [
			[/--> .*/y, 'res'],
			[/--\[(=*)\[[\s\S]*?\]\1\]/y, 'com'],
			[/--.*/y, 'com'],
			[/\[(=*)\[[\s\S]*?\]\1\]/y, 'str'],
			[/"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/y, 'str'],
			[/0[xX][\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y, 'num'],
			[/<(?:const|close)>/y, 'kw'],
			[/global(?=\s+[A-Za-z*])/y, 'kw'],
			[/::\w+::/y, 'kw']
		]
	},
	c: {
		words: new Set(C_WORDS.split(' ')),
		rules: [
			[/\/\*[\s\S]*?\*\//y, 'com'],
			[/#include <[^>]+>/y, 'str'],
			[/"(?:\\.|[^"\\\n])*"/y, 'str'],
			[/\d+(?:\.\d+)?/y, 'num']
		]
	},
	shell: {
		words: new Set(),
		rules: [
			[/#.*/y, 'com'],
			[/"[^"\n]*"|'[^'\n]*'/y, 'str'],
			[/(?<=^|\n)[\w.-]+/y, 'fn']
		]
	}
};

/** @param {string} code @param {string} lang */
export function highlight(code, lang) {
	const language = languages[lang];
	if (!language) return esc(code);
	const wrap = (/** @type {string} */ cls, /** @type {string} */ text) => `<span class="hl-${cls}">${esc(text)}</span>`;
	let out = '';
	let i = 0;
	outer: while (i < code.length) {
		for (const [re, cls] of language.rules) {
			re.lastIndex = i;
			const m = re.exec(code);
			if (m) {
				// The arrow itself is only a marker for the sample checker; show the output alone.
				out += cls === 'res' ? wrap('res', m[0].slice(4)) : wrap(cls, m[0]);
				i += m[0].length;
				continue outer;
			}
		}
		NAME.lastIndex = i;
		const word = NAME.exec(code)?.[0];
		if (word) {
			i += word.length;
			const call = lang !== 'shell' && /^\s?[({"[]/.test(code.slice(i, i + 2)) && code[i] !== '[' && code[i] !== ' ';
			out += language.words.has(word) ? wrap('kw', word) : call ? wrap('fn', word) : esc(word);
			continue;
		}
		out += /[^\w\s]/.test(code[i]) && lang !== 'shell' ? wrap('op', code[i]) : esc(code[i]);
		i++;
	}
	return out;
}
