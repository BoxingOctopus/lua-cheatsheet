// Site-wide Flowbite overrides, applied with <ThemeProvider> in +layout.svelte.
// Colours already come from the remapped Tailwind palette in app.css; these only adjust
// spacing and density so Flowbite's components fit a compact reference site.

/** @type {import('flowbite-svelte').ThemeConfig} */
export const theme = {
	table: {
		div: 'rounded-lg border border-rule shadow-none sm:rounded-lg',
		table: 'text-[15px] text-fg dark:text-fg'
	},
	tableHead: 'text-sm normal-case bg-white dark:bg-gray-800 border-b border-rule text-muted dark:text-muted',
	tableHeadCell: 'px-4 py-2.5 font-semibold',
	tableBodyCell: 'px-4 py-2.5 whitespace-normal font-normal align-top text-fg dark:text-fg',
	card: { base: 'max-w-none shadow-none p-5 gap-2' },
	dropdown: 'z-50 border border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-800',
	dropdownItem: {
		base: 'text-fg no-underline hover:bg-gray-100 dark:hover:bg-gray-700',
		active: 'text-accent dark:text-accent no-underline bg-gray-100 dark:bg-gray-700'
	}
};
