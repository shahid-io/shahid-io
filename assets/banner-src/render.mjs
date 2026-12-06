// Renders banner.html to ../banner.png at 2x, with transparent corners so the
// white card sits cleanly on GitHub's light and dark themes.
// Needs Playwright: `npx playwright install chromium` once, then `node render.mjs`.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 400 }, deviceScaleFactor: 2 });
await page.goto(`file://${join(here, "banner.html")}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(here, "..", "banner.png"), omitBackground: true });
await browser.close();
