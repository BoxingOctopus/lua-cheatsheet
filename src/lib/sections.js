// The cheat sheet's sections, in reading order. `samples` name files in src/samples, `wide` ones
// span both columns, `diagrams` are components in src/lib/diagrams, `rows` come from tables.js.
import { tables } from './tables.js';
import TableAnatomy from './diagrams/TableAnatomy.svelte';
import StringIndex from './diagrams/StringIndex.svelte';
import PatternAnatomy from './diagrams/PatternAnatomy.svelte';
import RequireFlow from './diagrams/RequireFlow.svelte';
import Closures from './diagrams/Closures.svelte';

/**
 * @typedef {{ id: string, title: string, link?: string, intro?: string, diagram?: import('svelte').Component,
 *   samples: Array<[name: string, title: string, wide?: boolean]>, rows?: string[][] }} Section
 */

/** @type {Section[]} */
export const sections = [
	{
		id: 'variables', title: 'Variables',
		intro: 'Names are global unless you say <code>local</code>, so say it nearly every time.',
		samples: [['variables', 'Local and global'], ['attribs', 'Constants and auto-close'], ['globals55', 'Declared globals', true]]
	},
	{
		id: 'types', title: 'Types',
		intro: 'There are eight. Values have types and variables don’t.',
		rows: tables.types,
		samples: [['truthiness', 'What counts as true', true]]
	},
	{ id: 'operators', title: 'Operators', rows: tables.operators, samples: [] },
	{
		id: 'control', title: 'Control flow',
		samples: [['conditions', 'If'], ['iterate', 'Loop over a table'], ['loops', 'Counting and conditions'], ['continue', 'Skip to the next item']]
	},
	{
		id: 'functions', title: 'Functions',
		intro: 'Functions are ordinary values. Extra arguments are dropped and missing ones are nil.',
		diagram: Closures,
		samples: [['functions', 'Results and defaults'], ['closures', 'Closures'], ['varargs', 'Variable arguments'], ['varargs55', 'Named varargs']]
	},
	{
		id: 'tables', title: 'Tables',
		intro: 'The one data structure. A table is a list, a map, an object or a module depending on how you use it, and lists start at 1.',
		diagram: TableAnatomy,
		rows: tables.tablelib,
		samples: [['tables', 'Fields and references'], ['lists', 'Lists'], ['copy', 'Deep copy', true]]
	},
	{
		id: 'strings', title: 'Strings',
		diagram: StringIndex,
		rows: tables.strings,
		samples: [['strings', 'Quotes, long strings, building', true]]
	},
	{
		id: 'patterns', title: 'Patterns',
		intro: 'Lua’s own matching language, used by <code>find</code>, <code>match</code>, <code>gmatch</code> and <code>gsub</code>.',
		diagram: PatternAnatomy,
		rows: tables.patterns,
		samples: [['patterns', 'Match, loop, replace', true], ['split', 'Trim and split', true]]
	},
	{ id: 'math', title: 'Math', rows: tables.math, samples: [] },
	{
		id: 'modules', title: 'Modules',
		intro: 'A module is a file that returns a table.',
		diagram: RequireFlow,
		samples: [['module', 'Write one, load it', true]]
	},
	{
		id: 'errors', title: 'Errors',
		intro: 'Return nil plus a message for failures the caller should expect. Raise an error for bugs.',
		samples: [['errors', 'Raise, catch, return', true], ['xpcall', 'Catch with a handler', true]]
	},
	{ id: 'files', title: 'Files and system', rows: tables.system, samples: [['files', 'Read and write a file', true]] }
];
