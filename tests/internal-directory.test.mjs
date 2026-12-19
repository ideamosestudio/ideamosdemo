import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const root = new URL('../out/',import.meta.url);
test('El directorio interno cubre todas las páginas públicas sin blog ni duplicados',async()=>{
  const html=await readFile(new URL('directorio-interno/index.html',root),'utf8');
  const sitemap=await readFile(new URL('sitemap.xml',root),'utf8');
  const pages=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).filter(u=>!new URL(u).pathname.startsWith('/blog/'));
  const links=[...html.matchAll(/href="(https:\/\/ideamos\.com\.ar\/[^"]*)"><strong>[^<]+<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(links.sort(),pages.sort());
  assert.equal(new Set(links).size,links.length);
  assert.match(html,/name="robots" content="noindex,nofollow/);
  assert.doesNotMatch(sitemap,/directorio-interno/);
  for(const link of links)await access(new URL(new URL(link).pathname.slice(1)+'index.html',root));
});
