import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const cssUrl = new URL("../app/site-cta.css", import.meta.url);
const layoutUrl = new URL("../app/layout.tsx", import.meta.url);

test("the global CTA interaction layer is loaded last", async () => {
  const layout = await readFile(layoutUrl, "utf8");
  assert.match(layout, /import "\.\/editorial-footer\.css";\s*import "\.\/site-cta\.css";/);
});

test("all CTA states follow the approved capsule, 32px padding and fixed geometry", async () => {
  const css = await readFile(cssUrl, "utf8");

  assert.match(css, /@layer ideamos-cta/);
  assert.match(css, /padding: 0 32px !important/);
  assert.match(css, /min-height: 52px !important/);
  assert.match(css, /border-radius: 999px !important/);
  assert.match(css, /letter-spacing: 1px !important/);
  assert.doesNotMatch(css, /letter-spacing: 2px/);
  assert.match(css, /--cta-start: #ff3d00;[\s\S]*?--cta-middle: #ff7a00;[\s\S]*?--cta-end: #b51f00;/);
  assert.match(css, /--cta-start: #771000;[\s\S]*?--cta-middle: #ff2900;[\s\S]*?--cta-end: #ffad3e;/);
  assert.match(css, /transform: none !important/);
  assert.match(css, /scale: none !important/);
  assert.match(css, /border: 2px solid #ff6509 !important/);
});

test("standalone service, price and case pages opt into the shared CTA family", async () => {
  for (const route of ["diseno-web-industrial", "diseno-web-industrial/metalurgicas", "diseno-web-para-pymes", "agencia-google-ads", "agencia-posicionamiento-seo", "rediseno-web", "precios", "casos-de-exito/almat", "herramientas"]) {
    const html = await readFile(new URL(`../out/${route}/index.html`, import.meta.url), "utf8");
    assert.match(html, /class="[^"]*\bsite-cta\b[^"]*"/, route);
  }
});
