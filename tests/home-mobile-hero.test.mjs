import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('mobile home uses the compact cover with its contact action and client logos', async () => {
  const html = await readFile(new URL('../out/index.html', import.meta.url), 'utf8');
  const source = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
  const heroSource = await readFile(new URL('../components/HomeHero.tsx', import.meta.url), 'utf8');
  const hero = html.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero);
  assert.match(hero, /data-compact-mobile=""/);
  assert.match(hero, /Diseño web y/);
  assert.match(hero, /tiendas online/);
  assert.match(hero, /para <span class="hero-title-accent">hacer crecer/);
  assert.match(hero, /Quiero una asesoría<\/span>/);
  assert.doesNotMatch(hero, /hero-assurance|hero-work-mobile|hero-concept-(?:architecture|fashion)/);
  assert.match(heroSource, /hero-title-desktop">Experiencias digitales/);
  assert.match(heroSource, /desktop-only">DISEÑO WEB Y MARKETING DIGITAL/);
  assert.match(heroSource, /mobile-only">DISEÑO WEB Y MKT DIGITAL/);
  assert.match(source, /hero h1>\.hero-title-desktop\{padding:/);
  assert.match(hero, /hero-clients"><div class="logo-track"/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(html.replace(/<!--[\s\S]*?-->/g, ''), /generar <br class="statement-title-desktop-break"/);
  const landing = await readFile(new URL('../out/diseno-web-autoadministrable/index.html', import.meta.url), 'utf8');
  const showcase = page => page.split('</section>')[1] + page.split('</section>')[2];
  assert.equal(showcase(html), showcase(landing));
  assert.deepEqual([...html.matchAll(/<section\b[^>]*>/g)].slice(0, 4).map(([section]) =>
    section.match(/id="([^"]+)"/)?.[1] ?? section.match(/class="([^"]+)"/)?.[1]
  ), ['inicio', 'web-sin-subtitulo', 'web-sin-subtitulo-2', 'service-guide service-directory']);
  assert.equal((html.match(/class="statement white-section shared-section-bg"/g) ?? []).length, 2);
  assert.match(source, /service-directory__contact cta-glow secondary" href=\{WHATSAPP_URL\}/);
  assert.match(source, /service-directory__contact\{[^}]*width:322px/);
  assert.match(source, /QUIERO ASESORAMIENTO PARA MI PROYECTO/);
  assert.match(source, /Desde Buenos Aires, acompañamos a empresas de Argentina/);
  assert.match(source, /Diseño web y marketing digital para <span>tu empresa<\/span>/);
  const directorySource = source.match(/<section className="service-guide service-directory"[\s\S]*?<\/section>/)?.[0];
  assert.ok(directorySource);
  assert.doesNotMatch(directorySource, /data-reveal|transitionDelay/);
  assert.doesNotMatch(source, /data-service-(?:panel|step|progress|current)/);
  assert.doesNotMatch(source, /service-directory__progress/);
});
