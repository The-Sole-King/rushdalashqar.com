/**
 * Regenerates favicon PNGs and the social-share image (public/og.png).
 * Run after changing your name/headline:  node scripts/generate-images.mjs
 * Requires Playwright (npx playwright install chromium) — only needed locally, not for deploys.
 */
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const fontCss = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(new URL(`../node_modules/@fontsource-variable/${pkg}/files/${file}`, import.meta.url)).toString('base64')}`;
const inter = fontCss('inter', 'inter-latin-wght-normal.woff2');
const mono = fontCss('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2');
const fonts = `
  @font-face { font-family: Inter; src: url(${inter}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: Mono; src: url(${mono}) format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }`;

const icon = (size) => `<html><head><style>${fonts}
  body { width:${size}px; height:${size}px; background:#08090b; display:grid; place-items:center;
    font: 700 ${size * 0.34}px Mono; color:#f1f3f6; letter-spacing:-0.04em; }
  b { color:#3b8cff; font-weight:700 }</style></head><body><div><b>&lt;</b>RA<b>/&gt;</b></div></body></html>`;

const og = `<html><head><style>${fonts}
  body { width:1200px; height:630px; background:#08090b; color:#f1f3f6; font-family:Inter; padding:80px 88px; position:relative; overflow:hidden; }
  .grid { position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px); background-size:48px 48px;
    -webkit-mask-image: radial-gradient(ellipse 90% 80% at 70% 20%, #000 30%, transparent 100%); }
  .glow { position:absolute; width:900px; height:600px; right:-300px; top:-300px; background:radial-gradient(closest-side, rgba(59,140,255,.22), transparent); }
  .logo { font: 700 30px Mono; position:relative } .logo b { color:#3b8cff }
  h1 { font-size:104px; font-weight:650; letter-spacing:-0.04em; line-height:1; margin-top:118px; position:relative }
  h1 i { color:#3b8cff; font-style:normal }
  p { font-size:32px; color:#9aa1ad; margin-top:28px; max-width:900px; line-height:1.35; position:relative }
  .url { position:absolute; bottom:72px; right:88px; font: 500 24px Mono; color:#646b77 }
  </style></head><body><div class="grid"></div><div class="glow"></div>
  <div class="logo"><b>&lt;</b>RA<b> /&gt;</b></div>
  <h1>Rushd Alashqar<i>.</i></h1>
  <p>Software Developer · Computer Science @ Western</p>
  <div class="url">rushdalashqar.com</div></body></html>`;

const browser = await chromium.launch();
const shot = async (html, w, h, path) => {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path, omitBackground: false });
  await page.close();
};
await shot(og, 1200, 630, 'public/og.png');
await shot(icon(180), 180, 180, 'public/apple-touch-icon.png');
await shot(icon(32), 32, 32, 'public/favicon-32.png');
await shot(icon(512), 512, 512, 'public/icon-512.png');
await browser.close();
console.log('images generated');
