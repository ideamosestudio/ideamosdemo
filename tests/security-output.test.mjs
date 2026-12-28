import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
const out = new URL('../out/', import.meta.url);
async function pages(dir) {
 const entries = await readdir(dir, {withFileTypes:true});
 const groups = await Promise.all(entries.map(e => e.isDirectory() ? pages(new URL(e.name+'/',dir)) : e.name.endsWith('.html') ? [new URL(e.name,dir)] : []));
 return groups.flat();
}
test('all application pages constrain base URLs, embedded objects and form destinations', async () => {
 let checked=0;
 for(const file of await pages(out)) {
  const html=await readFile(file,'utf8');
  if(!html.includes('<html')) continue;
  assert.match(html, /http-equiv="Content-Security-Policy"/i, file.pathname);
  assert.match(html, /base-uri (?:'|&#x27;)self(?:'|&#x27;)/, file.pathname);
  assert.match(html, /object-src (?:'|&#x27;)none(?:'|&#x27;)/, file.pathname);
  if (file.pathname.endsWith('/portfolio/404.html') || file.pathname.endsWith('/seguimiento-comercial.html')) {
   assert.match(html, /form-action (?:'|&#x27;)none(?:'|&#x27;)/, file.pathname);
  } else {
   assert.match(html, /form-action (?:'|&#x27;)self(?:'|&#x27;) https:\/\/mailer\.ideamos\.com\.ar/, file.pathname);
  }
  checked++;
 }
 assert.ok(checked>=9);
});
test('all public pages preload the compressed brand font', async () => {
 for (const route of ['index.html','contacto/index.html','tiendas-online/index.html']) {
  const html=await readFile(new URL(route,out),'utf8');
  assert.ok(html.includes('/fonts/Gilroy-ExtraBold.woff2'));
  assert.ok(!html.includes('/fonts/Gilroy-ExtraBold.otf'));
 }
});

test('export authorizes script bytes per document before any executable content', async () => {
  const { createHash } = await import('node:crypto');
  const hash = data => 'sha256-' + createHash('sha256').update(data).digest('base64');
  const assets = new Map();
  for (const file of await pages(out)) {
    const html = await readFile(file, 'utf8');
    if (!html.includes('<script')) continue;
    const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/i);
    assert.ok(policy && policy.index < html.indexOf('<script'), file.pathname);
    const sources = policy[1].match(/script-src ([^;]+)/)?.[1] ?? '';
    assert.ok(sources.includes("'strict-dynamic'"), file.pathname);
    assert.doesNotMatch(sources, /unsafe-inline|unsafe-eval/);
    assert.match(policy[1], /script-src-attr 'none'/);
    for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (attrs.includes('application/ld+json')) continue;
      const src = attrs.match(/\bsrc="([^"]+)"/)?.[1];
      let value;
      if (src) {
        const url = src.includes('/_next/') ? new URL(src.slice(src.indexOf('_next/')), out) : new URL(src, file);
        if (!assets.has(url.href)) assets.set(url.href, hash(await readFile(url)));
        value = assets.get(url.href);
        assert.ok(attrs.includes('integrity="' + value + '"'), src);
      } else {
        value = hash(body.replace(/\r\n?/g, '\n'));
      }
      assert.ok(sources.includes("'" + value + "'"), file.pathname);
    }
  }
});
