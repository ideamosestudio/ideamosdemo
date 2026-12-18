import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('precios es indexable, está en el sitemap y mantiene encabezados consecutivos', async () => {
  const read = path => readFile(new URL('../out/' + path, import.meta.url), 'utf8');
  assert.match(await read('sitemap.xml'), /\/precios\//);
  assert.doesNotMatch(await read('404.html'), /href="[^"]*\/precios\//);
  const html = await read('precios/index.html');
  assert.match(html, /name="robots" content="index, follow"/);
  assert.ok(html.includes('Hasta 10 categorías'));
  assert.ok(!html.includes('Hasta 20 categorías'));
  for (const file of ['llms.txt', 'llms-full.txt']) {
    assert.ok((await read(file)).includes('https://ideamos.com.ar/portfolio/'));
    assert.ok((await read(file)).includes('https://ideamos.com.ar/precios/'));
  }
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const name of ['Landing page', 'Web básica', 'Tienda base', 'Tienda pyme']) {
    assert.ok(html.includes(`<h2>${name}</h2>`));
  }
  let previous = 0;
  for (const heading of html.matchAll(/<h([1-6])\b/g)) {
    const level = Number(heading[1]);
    assert.ok(level <= previous + 1, `Salto h${previous} a h${level}`);
    previous = level;
  }
});

test('precios expone los cuatro importes de partida y un destino de consulta', async () => {
  const html = await readFile(new URL('../out/precios/index.html', import.meta.url), 'utf8');
  const plans = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(plans.length, 4);
  for (const [,markup] of plans) {
    assert.match(markup, /Desde[\s\S]*\$ [\d.]+/);
    assert.match(markup, /href="#alcance"/);
  }
  assert.match(html, /id="alcance"/);
  assert.match(html, /href="https:\/\/wa.me\/\d+\?text=[^"]*Landing%20page/);
});

test('los precios mínimos coinciden con el HTML y el catálogo está disponible sin JavaScript', async () => {
  const html = await readFile(new URL('../out/precios/index.html', import.meta.url), 'utf8');
  const catalog = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match=>JSON.parse(match[1])).find(item=>item["@type"]==="OfferCatalog");
  assert.equal(catalog.itemListElement.length,4);
  const body=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  for(const {name,url,priceSpecification} of catalog.itemListElement){
    assert.equal(priceSpecification.priceCurrency,"ARS");
    const article=body.split('id="'+new URL(url).hash.slice(1)+'"')[1].split('</article>')[0];
    assert.ok(article.includes(name));
    assert.ok(article.includes("$ "+priceSpecification.minPrice.toLocaleString("es-AR")));
    assert.ok(body.includes("<h3>"+name+"</h3>"));
  }
});
