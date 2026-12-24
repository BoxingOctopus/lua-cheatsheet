import text from '../../../LICENSE-MIT?raw';

export const prerender = true;

// Served from the site so the footer link works while the repo is private.
export const GET = () => new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
