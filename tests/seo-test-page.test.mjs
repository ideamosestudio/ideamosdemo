import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = path => readFile(new URL("../out/" + path, import.meta.url), "utf8");

test("SEO TEST usa una ruta propia y mantiene Posicionamiento como destino público", async () => {
  const [preview, original, home, sitemap] = await Promise.all([
    read("seotest/index.html"), read("posicionamiento-web/index.html"), read("index.html"), read("sitemap.xml"),
  ]);
  assert.match(preview, /<title>SEO TEST \| Ideamos<\/title>/);
  assert.match(preview, /name="robots" content="noindex, nofollow"/);
  assert.match(preview, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/seotest\/"/);
  assert.match(preview, /"@id":"https:\/\/ideamos\.com\.ar\/seotest\/#preguntas"/);
  assert.match(original, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/posicionamiento-web\/"/);
  assert.doesNotMatch(original, /name="robots" content="noindex/);
  assert.match(sitemap, /\/posicionamiento-web\//);
  for (const html of [original, home, sitemap]) assert.doesNotMatch(html, /\/seotest\//);
});
