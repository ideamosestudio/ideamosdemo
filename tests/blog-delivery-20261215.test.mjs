import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('renovación conserva URL y publicación e incorpora un plan verificable', async()=>{
 const slug='blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/';
 const html=await readFile(new URL('../out/'+slug+'index.html',import.meta.url),'utf8');
 const graph=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(m=>{const s=JSON.parse(m[1]);return s['@graph']??[s];});
 const post=graph.find(s=>s['@type']==='BlogPosting');
 assert.equal(post.datePublished,'2026-10-24');assert.equal(post.dateModified,'2026-12-15');
 assert.equal((html.match(/<h1[\s>]/g)??[]).length,1);
 assert.ok(html.includes('rel="canonical" href="https://ideamos.com.ar/'+slug+'"'));
 for(const value of ['mapa de decisiones','Ejemplo ilustrativo','salida con responsables','enlaces que ya usan tus clientes'])assert.ok(html.includes(value));
 for(const href of ['/diseno-web-autoadministrable/','/portfolio/','/contacto/'])assert.ok(html.includes('href="'+href+'"'));
 const xml=await readFile(new URL('../out/sitemap.xml',import.meta.url),'utf8');
 const entry=[...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m=>m[1]).find(e=>e.includes('/'+slug+'</loc>'));
 assert.match(entry,/<lastmod>2026-12-15<\/lastmod>/);assert.doesNotMatch(xml,/\/precios\//);
});
