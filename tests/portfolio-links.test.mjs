import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const out = new URL("../out/", import.meta.url);
const readPage = (slug = "") => readFile(new URL(`${slug ? `${slug}/` : ""}index.html`, out), "utf8");

test("Portfolio aparece como enlace rastreable en los menús de escritorio y móvil", async () => {
  for (const slug of ["", "diseno-web-autoadministrable", "tiendas-online", "marketing-digital", "posicionamiento-web", "casos-de-exito"]) {
    const html = await readPage(slug);
    assert.equal((html.match(/data-specular-ctas=""/g) ?? []).length, slug === "casos-de-exito" ? 0 : 1, slug);
    for (const className of ["nav-links desktop-navigation", "mobile-menu-nav"]) {
      const nav = html.match(new RegExp(`<nav class="${className}"[^>]*>([\\s\\S]*?)<\\/nav>`))?.[1];
      assert.ok(nav, `${slug}: ${className}`);
      assert.match(nav, /<a href="(?:\/[^"\s]+)?\/portfolio\/"[^>]*>(?:<span>)?Portfolio/);
      assert.equal((nav.match(/<a /g) ?? []).length, 5);
    }
  }
});

test("la home ofrece el portfolio junto al contacto principal, sin duplicarlo", async () => {
  const html = await readPage();
  const actions = html.match(/<div class="pdw-actions">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(actions);
  assert.equal((actions.match(/<a /g) ?? []).length, 2);
  assert.match(actions, /class="cta-glow primary" href="https:\/\/wa.me\//);
  assert.match(actions, /class="cta-glow secondary" href="(?:\/[^"\s]+)?\/portfolio\/"/);
  assert.match(actions, /Ver portfolio completo/);
  assert.doesNotMatch(actions, /<svg class="site-arrow"/);
});

test("los servicios enlazan el portfolio junto a sus ejemplos, sin depender de JavaScript", async () => {
  for (const slug of ["diseno-web-autoadministrable", "test2027"]) {
    const html = await readPage(slug);
    const section = html.split('id="web-sin-subtitulo-2"')[1].split("</section>")[0];
    if (slug === "diseno-web-autoadministrable") {
      const first = html.split('id="web-sin-subtitulo"')[1].split("</section>")[0];
      assert.match(first, /cylsa-laptop-10500ms\.mp4/);
      assert.match(section, /sphere-laptop\.mp4/);
      assert.match(section, /sphere-laptop-poster\.webp/);
    } else {
      assert.match(section, /cylsa-laptop-10500ms\.mp4/);
    }
    assert.match(section, /Tu próximo cliente/);
    assert.match(section, /<a class="orange-cta" href="(?:\/[^"\s]+)?\/portfolio\/">VER EL PORTFOLIO COMPLETO<\/a>/);
  }
  const shop = await readPage("tiendas-online");
  const catalog = shop.split('id="web-sin-subtitulo"')[1].split("</section>")[0];
  assert.ok(catalog);
  assert.equal((catalog.match(/<a\s/g) ?? []).length, 1);
  assert.match(catalog, /QUIERO QUE ME ASESOREN/);
  assert.doesNotMatch(catalog, /Ver proyectos de tiendas online/);
  assert.ok((await readFile(new URL("portfolio/index.html", out), "utf8")).includes('rel="canonical" href="https://ideamos.com.ar/portfolio/"'));
});

test("Diseño Web reúne el contacto y el portfolio en un máximo de dos CTA", async () => {
  const html = await readPage("diseno-web-autoadministrable");
  const preview = await readPage("test2027");
  const hero = html.split('<section class="hero"')[1].split("</section>")[0];
  assert.doesNotMatch(hero, /hero-clients|logo-track|hero-work-mobile/);
  assert.match(hero, /Expertos en diseño web<\/span> <em[^>]*>para captar clientes<\/em>/);
  const actions = hero.match(/<div class="hero-actions">([\s\S]*?)<\/div>/)[1];
  assert.equal((actions.match(/href="https:\/\/wa\.me\//g) ?? []).length, 2);
  const benefits = html.split('id="tiendas"')[1].split("</section>")[0];
  assert.equal((benefits.match(/<a\s/g) ?? []).length, 2);
  assert.match(benefits, /href="https:\/\/wa\.me\/[^"]*">QUIERO HABLAR DE MI PROYECTO/);
  assert.match(benefits, /href="#portfolio">VER TRABAJOS REALIZADOS/);
  assert.doesNotMatch(html, /id="soluciones-digitales"|INNOVACIÓN POR EXPERTOS/);
  assert.match(html, /id="portfolio"[\s\S]*class="home-testimonials"/);
  assert.match(preview, /name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(html, /name="robots" content="noindex/);
});
