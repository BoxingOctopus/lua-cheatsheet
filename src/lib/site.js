/* global __SITE_URL__ */
// Site-wide metadata used by the <Seo> component, sitemap and robots.txt.

export const siteName = 'Lua Cheat Sheet';

/** Absolute origin, e.g. "https://example.vercel.app", or '' when unknown (local dev). */
export const siteUrl = __SITE_URL__;

/** Social share image, served from /static. */
export const shareImage = {
	path: '/og-image.png',
	width: 1200,
	height: 630,
	alt: 'Lua Cheat Sheet, with the Lua logo on a pale moon'
};

/** Every page, for the navigation and the sitemap. */
export const pages = /** @type {const} */ ([
	['/', 'Cheat Sheet'],
	['/metatables', 'Metatables'],
	['/coroutines', 'Coroutines'],
	['/c-api', 'C API'],
	['/wild', 'In the Wild'],
	['/versions', 'Versions'],
	['/gotchas', 'Gotchas']
]);

/** @param {string} path */
export const absolute = (path) => (siteUrl ? siteUrl + path : path);
