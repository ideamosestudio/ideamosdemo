import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('mobile home uses the compact cover with its contact action and client logos', async () => {
  const html = await readFile(new URL('../out/index.html', import.meta.url), 'utf8');
  const source = await readFile(new URL('../components/HomeWebStatement.tsx', import.meta.url), 'utf8');
  const heroSource = await readFile(new URL('../components/HomeHero.tsx', import.meta.url), 'utf8');
  const hero = html.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero);
  assert.match(hero, /data-compact-mobile=""/);
  assert.doesNotMatch(hero, /data-preview-video|data-cylsa-tablet/);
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
  const sections = html.match(/<section\b[^>]*>[\s\S]*?<\/section>/g);
  assert.deepEqual(sections.slice(0, 7).map(section => section.match(/\bid="([^"]+)"/)?.[1]), [
    'inicio', 'servicios-destacados', 'web-sin-subtitulo', 'tiendas',
    'web-sin-subtitulo-2', 'google', 'portfolio',
  ]);
  const directory = sections[1];
  assert.match(directory, /<a class="orange-cta" href="https:\/\/wa\.me\//);
  assert.match(directory, /QUIERO ASESORAMIENTO PARA MI PROYECTO/);
  assert.match(directory, /QUIERO CONTACTARME/);
  assert.match(directory, /Desde Buenos Aires, acompañamos a empresas de Argentina/);
  assert.match(directory, /Diseño web y marketing digital para <span>tu empresa<\/span>/);
  assert.doesNotMatch(directory, /data-reveal|transitionDelay|data-service-(?:panel|step|progress|current)|service-directory__progress/);
  for (const index of [1, 2, 4, 5]) assert.match(sections[index], /data-circular-identity/);
  for (const index of [2, 4]) assert.match(sections[index], /cylsa-laptop-10500ms\.mp4/);
  assert.match(sections[5], /aria-label="SEO · GOOGLE ADS" data-circular-identity/);
  assert.match(sections[5].replace(/<[^>]+>/g, ''), /SEO\*GOOGLE ADS\*/);
  assert.match(sections[5], /01-Posicionamiento-Frontal\.webm/);
  assert.equal((html.match(/id="google"/g) ?? []).length, 1);
});
