import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('fichas de producto amplía variantes sin cambiar URL ni publicación', async () => {
  const slug = 'blog/tiendas-online/como-crear-fichas-de-producto/';
  const html = await readFile(new URL('../out/' + slug + 'index.html', import.meta.url), 'utf8');
  const graph = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(m => {
    const schema = JSON.parse(m[1]); return schema['@graph'] ?? [schema];
  });
  const post = graph.find(s => s['@type'] === 'BlogPosting');
  assert.equal(post.datePublished, '2026-11-13');
  assert.equal(post.dateModified, '2026-12-09');
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
  assert.match(html, /rel="canonical" href="https:\/\/ideamos.com.ar\/blog\/tiendas-online\/como-crear-fichas-de-producto\/"/);
  for (const text of ['producto y variante', 'códigos ficticios', 'REM-NEG-M', 'dato faltante', 'Mantené la ficha']) assert.ok(html.includes(text));
  for (const path of ['/tiendas-online/', '/portfolio/', '/contacto/']) assert.ok(html.includes('href="' + path + '"'));
  assert.match(html, /fichas-de-producto(?:-640)?\.webp/);
  const xml = await readFile(new URL('../out/sitemap.xml', import.meta.url), 'utf8');
  const entry = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]).find(e => e.includes('/' + slug + '</loc>'));
  assert.match(entry, /<lastmod>2026-12-09<\/lastmod>/);
  assert.doesNotMatch(xml, /\/precios\//);
});
