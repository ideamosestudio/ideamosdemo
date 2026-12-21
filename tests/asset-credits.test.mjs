import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {addCredit, originals} from "../scripts/credit-assets.mjs";

test("las imágenes originales conservan la autoría al publicarse", async () => {
  const files = (await originals()).map((file) => file.replaceAll("\\", "/"));
  assert.ok(files.includes("public/media/organico/barrio.webp"));
  for (const file of files) {
    const image = await readFile(file.replace(/^public\//, "out/"));
    assert.equal(addCredit(image), image, file);
    assert.ok(image.includes('photoshop:Credit="Ideamos"'), file);
    assert.ok(image.includes('photoshop:Source="https://ideamos.com.ar/"'), file);
  }
});

test("robots distingue búsqueda, consultas y recopilación para entrenamiento", async () => {
  const robots = await readFile("out/robots.txt", "utf8");
  const rules = new Map();
  for (const block of robots.split(/\r?\n\s*\r?\n/)) {
    const access = block.match(/^(Allow|Disallow): \/$/gmi) ?? [];
    for (const [,agent] of block.matchAll(/^User-agent: (.+)$/gmi)) {
      assert.ok(!rules.has(agent), agent);
      rules.set(agent, access);
    }
  }
  for (const name of ["*", "Googlebot", "Bingbot", "Applebot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"]) {
    assert.deepEqual(rules.get(name), ["Allow: /"], name);
  }
  for (const name of ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "meta-externalagent"]) {
    assert.deepEqual(rules.get(name), ["Disallow: /"], name);
  }
});
