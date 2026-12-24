// Source text of every code sample, keyed by file name.
const files = /** @type {Record<string, string>} */ (
	import.meta.glob(['../samples/*.lua', '../wild/*.lua', '../c/*.c'], { query: '?raw', import: 'default', eager: true })
);

/** @type {Record<string, string>} */
export const sources = Object.fromEntries(Object.entries(files).map(([path, text]) => [path.replace(/^.*\/|\.lua$/g, ''), text]));
