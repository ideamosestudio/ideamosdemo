import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('la portada presenta las líneas editoriales de Web, Tiendas y Google', async () => {
  const html = await readFile(new URL('../out/index.html', import.meta.url), 'utf8');
  const blocks = [...html.matchAll(/<p class="statement-copy module-base-copy">(.*?)<\/p>/g)];
  const lines = blocks.map(([, block]) =>
    [...block.matchAll(/<span class="module-base-copy__line">(.*?)<\/span>/g)]
      .map(([, line]) => line.replace(/<[^>]+>/g, ''))
  );
  assert.deepEqual(lines.map(group => group.length), [3, 3, 4]);
  assert.ok(lines.flat().every(line => line.length > 0 && line.length <= 80));
  assert.deepEqual(lines[2], [
    'Atraemos personas con decisión de compra que buscan lo que ofrecés.',
    'Combinamos SEO y Google Ads para darte visibilidad y mejores resultados.',
    'Medimos llamadas y mensajes para invertir donde realmente rinde.',
    'Hablemos de tu negocio y armemos una estrategia para crecer.',
  ]);
  assert.deepEqual([...blocks[2][1].matchAll(/<b>(.*?)<\/b>/g)].map(match => match[1]), [
    'Atraemos personas con decisión de compra',
    'visibilidad y mejores resultados.',
    'invertir donde realmente rinde.',
    'Hablemos de tu negocio y armemos una estrategia para crecer.',
  ]);
});

test('los módulos base compartidos mantienen sus grupos de texto y tipografía', async () => {
  const source = await readFile(new URL('../app/HomePage.tsx', import.meta.url), 'utf8')
    + await readFile(new URL('../components/HomeWebStatement.tsx', import.meta.url), 'utf8');
  const css = source + await readFile(new URL('../app/split-module-consistency.css', import.meta.url), 'utf8');

  assert.equal((source.match(/<span className="module-base-copy__group">/g) ?? []).length, 4);
  assert.equal((source.match(/<span className="module-base-copy__line">/g) ?? []).length, 8);
  assert.match(source, /Charlemos de tu proyecto/);
  assert.match(source, /Hablemos de tu negocio/);
  assert.match(css, /font:300 15px\/1\.65/);
  assert.match(css, /max-width:600px/);
  assert.match(css, /margin-top:1\.65em/);
  assert.match(css, /hyphens:none/);
});
