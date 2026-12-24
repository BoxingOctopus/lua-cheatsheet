// Renders static/og-image.png and static/apple-touch-icon.png. Needs Playwright (not a
// dependency): npx playwright install chromium, then node scripts/og.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const { chromium } = createRequire(import.meta.url)('playwright');
const logo = `data:image/svg+xml;base64,${readFileSync('static/lua-logo.svg', 'base64')}`;
const font = readFileSync('node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2', 'base64');

const browser = await chromium.launch();
const page = await browser.newPage();

/** @param {string} path @param {number} width @param {number} height @param {string} body */
async function shot(path, width, height, body) {
	await page.setViewportSize({ width, height });
	await page.setContent(`<style>@font-face{font-family:U;src:url(data:font/woff2;base64,${font});font-weight:200 900}
		body{margin:0;height:100vh;display:flex;align-items:center;background:#000080;color:#fafbff;font-family:U}
		.moon{background:#f4eec6;border-radius:50%;display:grid;place-items:center;aspect-ratio:1;flex:none}img{width:68%}</style>${body}`);
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path });
}

await shot('static/og-image.png', 1200, 630, `<div style="padding:0 0 0 80px;flex:1"><div style="font-size:78px;font-weight:600;line-height:1.12;letter-spacing:-.02em">Lua<br>Cheat<br>Sheet</div>
	<div style="font-size:24px;font-weight:300;margin-top:32px;color:#f4eec6">Tested on 5.1 to 5.5 and LuaJIT</div></div><div class="moon" style="width:440px;margin-right:80px"><img src="${logo}"></div>`);
await shot('static/apple-touch-icon.png', 180, 180, `<div style="background:#f4eec6;width:100%;height:100%;display:grid;place-items:center"><img src="${logo}"></div>`);
await browser.close();
