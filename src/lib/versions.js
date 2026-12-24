// Which Lua versions a sample or table row runs on. compat.json is written by
// scripts/check_samples.py, which actually runs them.
import compat from './compat.json';

export const versions = ['5.1', 'JIT', '5.2', '5.3', '5.4', '5.5'];

/** @type {Record<string, string[]>} */
const samples = compat.samples;
/** @type {Record<string, string[]>} */
const rows = compat.rows;

/** Short tag such as "5.3+" or "5.2+ and LuaJIT", or '' when it runs everywhere. @param {string[]} [list] */
function tag(list) {
	if (!list || list.length === versions.length) return '';
	const first = list.find((v) => v !== 'JIT');
	const name = first === '5.5' ? '5.5' : `${first}+`;
	return list.includes('JIT') ? `${name} and LuaJIT` : name;
}

export const sampleTag = (/** @type {string} */ name) => tag(samples[name]);
export const rowTag = (/** @type {string} */ code) => tag(rows[code]);
export const runsOn = (/** @type {string} */ code, /** @type {string} */ version) => rows[code]?.includes(version) ?? false;
