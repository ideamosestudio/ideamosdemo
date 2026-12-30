import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("hero poster preload is limited to the home page", async () => {
  for (const route of ["blog/", "contacto/", "portfolio/"]) {
    const html = await readFile(new URL("../out/" + route + "index.html", import.meta.url), "utf8");
    assert.doesNotMatch(html, /<link[^>]+rel="preload"[^>]+hero-poster/);
  }
});

test("blog listing prioritizes only its first image, related cards remain lazy", async () => {
  const html = await readFile(new URL("../out/blog/index.html", import.meta.url), "utf8");
  const cards = html.match(/<img[^>]+class="blog-card-image"[^>]*>/g);
  assert.ok(cards.length > 1);
  assert.match(cards[0], /loading="eager"/);
  for (const card of cards.slice(1)) assert.match(card, /loading="lazy"/);
});

test("analytics initializes promptly and only once across remounts", async () => {
  const source = await readFile(new URL("../components/DeferredAnalytics.tsx", import.meta.url), "utf8");
  const body = source.split("useEffect(() => {")[1].split("}, [containerId])")[0];
  const nodes = [];
  const scheduled = [];
  const window = {
    addEventListener: () => {},
    removeEventListener: () => {},
    requestIdleCallback: (callback, options) => {
      assert.equal(options.timeout, 1500);
      scheduled.push(callback);
      return 1;
    },
    cancelIdleCallback: () => {},
    setTimeout: (callback, delay) => {
      assert.equal(delay, 1500);
      scheduled.push(callback);
      return 2;
    },
    clearTimeout: () => {},
  };
  const document = {
    getElementById: id => nodes.find(node => node.id === id),
    createElement: () => ({}),
    head: { appendChild: node => nodes.push(node) },
  };
  const initialize = new Function("window", "document", "containerId", "attachMeasurement", "location", body);
  const setup=(search="")=>initialize(window,document,"GTM-TEST",()=>()=>{},{search,hostname:"ideamos.com.ar"});
  setup("?revision_interna=1");
  assert.equal(scheduled.length,0);
  setup();
  setup();
  assert.equal(nodes.length, 0);
  for (const callback of scheduled) callback();
  assert.equal(nodes.length, 1);
  assert.equal(nodes[0].async, true);
  assert.equal(window.dataLayer.length, 1);
  assert.equal(window.dataLayer[0].event, "gtm.js");
});

test("shared typography and browser icon stay within the transfer budget", async () => {
  const out = new URL("../out/", import.meta.url);
  const html = await readFile(new URL("portfolio/index.html", out), "utf8");
  const styles = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)];
  const css = (await Promise.all(styles.map(([,href]) =>
    readFile(new URL(href.replace(/^.*\/_next\//, "_next/"), out), "utf8")
  ))).join("");
  assert.doesNotMatch(css, /Roboto-Light\.ttf|gilroy\.[\w-]+\.otf|Poppins-600\./);
  for (const font of ["Gilroy-ExtraBold", "Roboto-Light-latin", "Poppins-600-latin"]) {
    assert.ok(css.includes("/fonts/" + font + ".woff2"), font);
  }
  assert.match(html, /rel="icon"[^>]*icon-96\.png/);
  const files = ["fonts/Roboto-Light-latin.woff2", "fonts/Poppins-600-latin.woff2", "icon-96.png"];
  const bytes = await Promise.all(files.map(async file => (await readFile(new URL(file, out))).length));
  assert.ok(bytes.reduce((total, size) => total + size, 0) < 85000);
});

test("home keeps offscreen shop artwork lazy and uses compact logo and font files", async () => {
  const out = new URL("../out/", import.meta.url);
  const html = await readFile(new URL("index.html", out), "utf8");
  const artwork = html.match(/<img[^>]*class="shop-feature-art"[^>]*>/g) ?? [];
  assert.equal(artwork.length, 8);
  for (const tag of artwork) assert.match(tag, /loading="lazy"/);
  const logos = new Set([...html.matchAll(/src="[^"]*\/(logos\/track\/[\w-]+\.webp)"/g)].map(match => match[1]));
  assert.equal(logos.size, 10);
  for (const logo of logos) assert.ok((await readFile(new URL(logo, out))).length < 8000);
  assert.ok((await readFile(new URL("fonts/Roboto-Light-core.woff2", out))).length < 26000);
});

test("home exposes the selected testimonial and keeps the closed menu inert", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  assert.match(html, /class="mobile-menu-overlay is-closed"[^>]*inert=""/);
  const controls = html.match(/<button[^>]*aria-label="Ver testimonio de [^>]*>/g) ?? [];
  assert.ok(controls.length >= 5);
  assert.equal(controls.filter(control => control.includes('aria-pressed="true"')).length, 1);
  for (const control of controls) assert.match(control, /aria-pressed="(true|false)"/);
});
