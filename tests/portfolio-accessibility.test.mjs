import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

test('portfolio opens directly on the catalogue without a cover', async () => {
  const html = await readFile(new URL('../out/portfolio/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /navigation-hero|internal-home-hero|Cada marca, un mundo/);
  assert.match(html, /<header class="nav nav-black/);
  assert.match(html, /<section class="work" id="trabajos"/);
});

test('portfolio project links use matching visible and accessible labels', async () => {
  const html = await readFile(new URL('../out/portfolio/index.html', import.meta.url), 'utf8');
  const links = [...html.matchAll(/<a class="project-link"[^>]*>[\s\S]*?<\/a>/g)];
  assert.ok(links.length >= 47);
  for (const [link] of links) {
    assert.match(link, /aria-label="Conocer el proyecto /);
    assert.match(link, /<span>Conocer el proyecto<\/span>/);
  }
});

test('portfolio colored covers do not repeat project names or category labels', async () => {
  const html = await readFile(new URL('../out/portfolio/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /class="cover-heading"/);
});

test('portfolio mockups keep balanced vertical spacing after removing cover headings', async () => {
  const css = await readFile(new URL('../app/portfolio/catalogue.css', import.meta.url), 'utf8');
  assert.match(css, /\.cover-desktop\{[^}]*top:16%[^}]*height:68%/);
  assert.match(css, /\.cover-phone\{[^}]*bottom:16%/);
  assert.match(css, /\.desktop-only-cover \.cover-desktop\{[^}]*height:68%;top:16%/);
});
test('portfolio keeps dark text on light surfaces and removes obsolete hero CSS', async () => {
  const css = await readFile(new URL('../app/portfolio/portfolio.css', import.meta.url), 'utf8');
  assert.match(css, /result-count,[\s\S]*?color:#535660/);
  assert.match(css, /search input\{color:#252730\}/);
  const catalogue = await readFile(new URL('../app/portfolio/catalogue.css', import.meta.url), 'utf8');
  assert.doesNotMatch(catalogue, /\.portfolio-cover\{/);
});

test('El catálogo y las fichas del portfolio publican los mismos proyectos en el mismo orden', async () => {
  const portfolio = new URL('../out/portfolio/', import.meta.url);
  const source = await readFile(new URL('projects.js',portfolio),'utf8');
  const projects = JSON.parse(source.replace(/^window.PROJECTS = /,'').trim().replace(/;$/,''));
  const html = await readFile(new URL('index.html',portfolio),'utf8');
  const ids = Array.from(html.matchAll(/data-card="([^"]+)"/g), m=>m[1]);
  assert.deepEqual(ids, projects.map(p=>p.id));
  const cards = [...html.matchAll(/<article class="project"[^>]*>[\s\S]*?<\/article>/g)];
  for (const [index, project] of projects.entries()) {
    const card = cards[index][0];
    if (project.url) assert.ok(card.includes('href="' + project.url + '"'), project.id);
    for (const key of ['image','cover','mobile','thumb','thumbLarge','phoneThumb','phoneThumbLarge']) {
      if (project[key]) await access(new URL(project[key], portfolio));
    }
  }
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(html.includes(ids.length+' proyectos para descubrir'));
  assert.equal(projects.find(p=>p.id==='liga-rugby-social')?.url,'');
});

test('El visor de escritorio solo usa la grilla cuando hay una ficha abierta', async () => {
  const css = await readFile(new URL('../app/portfolio/portfolio.css', import.meta.url), 'utf8');
  assert.match(css, /#project-dialog\[open\]\s*\{[^}]*display:\s*grid/);
  assert.doesNotMatch(css, /#project-dialog\s*\{[^}]*display:\s*(?:grid|flex|block)/);
  const html = await readFile(new URL('../out/portfolio/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /<dialog id="project-dialog"[^>]*\sopen\b/);
});
