import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = path => readFile(new URL("../out/" + path, import.meta.url), "utf8");

test("SEO TEST usa una ruta propia y mantiene Posicionamiento como destino público", async () => {
  const [preview, original, home, sitemap] = await Promise.all([
    read("seotest/index.html"), read("posicionamiento-web/index.html"), read("index.html"), read("sitemap.xml"),
  ]);
  assert.match(preview, /<title>SEO TEST \| Ideamos<\/title>/);
  assert.match(preview, /aria-label="Navegación principal"/);
  assert.doesNotMatch(preview, /aria-label="En esta página"/);
  assert.match(original, /aria-label="En esta página"/);
  assert.match(preview, /name="robots" content="noindex, nofollow"/);
  assert.match(preview, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/seotest\/"/);
  assert.match(preview, /"@id":"https:\/\/ideamos\.com\.ar\/seotest\/#preguntas"/);
  assert.match(original, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/posicionamiento-web\/"/);
  assert.doesNotMatch(original, /name="robots" content="noindex/);
  assert.match(sitemap, /\/posicionamiento-web\//);
  for (const html of [original, home, sitemap]) assert.doesNotMatch(html, /\/seotest\//);
});

test("solo SEO TEST reemplaza la portada de la calle por la de Diseño Web", async () => {
  const [preview, original] = await Promise.all([read("seotest/index.html"), read("posicionamiento-web/index.html")]);
  const cover = preview.match(/<section class="hero" id="inicio"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(cover);
  assert.match(cover, /\/media\/hero\.mp4/);
  assert.match(cover, /Tus clientes te buscan\.[\s\S]*¿Aparece tu negocio\?/);
  assert.equal(preview.match(/<h1\b/g)?.length, 1);
  assert.equal(preview.match(/ id="inicio"/g)?.length, 1);
  for (const anchor of ["contacto-servicio", "comparar"]) {
    assert.ok(cover.includes(`href="#${anchor}"`));
    assert.ok(preview.includes(`id="${anchor}"`));
  }
  assert.doesNotMatch(preview, /posicionamiento\/calle1774\.webp/);
  assert.match(original, /posicionamiento\/calle1774\.webp/);
});

test("SEO TEST compara los dos servicios con sus videos y enlaces propios", async () => {
  const [preview, original] = await Promise.all([read("seotest/index.html"), read("posicionamiento-web/index.html")]);
  const comparison = preview.match(/<section [^>]*id="servicios"[\s\S]*?<\/section>/)?.[0];
  assert.ok(comparison);
  assert.doesNotMatch(comparison, /<img\b(?![^>]*ideamos-symbol\.webp)/);
  const rows = comparison.match(/<article\b[\s\S]*?<\/article>/g);
  assert.equal(rows?.length, 2);
  for (const [index, name, slug] of [[0, "SEO", "agencia-posicionamiento-seo"], [1, "Ads", "agencia-google-ads"]]) {
    const row = rows[index];
    const path = `media/seotest/Ideamos-${name}-Blanco`;
    assert.ok(row.includes(`/${path}.mp4"`));
    assert.ok(row.includes(`/${path}.webp"`));
    assert.ok(row.includes(`/${slug}/"`));
    assert.match(row, /data-circular-identity[\s\S]*<h3>[\s\S]*<\/a>[\s\S]*<video [^>]*preload="none"/);
    assert.equal(row.match(/<li>/g)?.length, 3);
    for (const ext of ["mp4", "webp"]) {
      const file = await readFile(new URL(`../out/${path}.${ext}`, import.meta.url));
      assert.ok(file.length > 0);
    }
  }
  assert.doesNotMatch(original, /media\/seotest\//);
  assert.match(original, /organico\/taller-720\.webp/);
  assert.match(original, /portadas\/vidriera-ads-1080\.webp/);
});
