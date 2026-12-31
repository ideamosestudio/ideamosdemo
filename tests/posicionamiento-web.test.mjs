import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = path => readFile(new URL("../out/" + path, import.meta.url), "utf8");

const landing = () => read("posicionamiento-web/index.html");

test("Aparecé primero en Google lleva a la landing pública desde ambos menús", async () => {
  const [html, home, sitemap] = await Promise.all([landing(), read("index.html"), read("sitemap.xml")]);
  for (const page of [home, html]) {
    for (const label of ["Navegación principal", "Navegación mobile"]) {
      const menu = page.split('aria-label="' + label + '"')[1]?.split("</nav>")[0];
      assert.ok(menu, label);
      assert.match(menu, /href="[^"]*\/posicionamiento-web\/">(?:<span>)?Aparecé primero en Google/);
    }
    assert.doesNotMatch(page, /href="\/seotest\/|SEO TEST/);
  }
  assert.match(html, /<title>Posicionamiento web, SEO y Google Ads en Argentina \| Ideamos<\/title>/);
  assert.match(html, /<main [^>]*data-native-scroll="always"/);
  assert.doesNotMatch(html, /aria-label="En esta página"/);
  assert.match(html, /name="robots" content="index, follow"/);
  assert.doesNotMatch(html, /name="(?:robots|googlebot)" content="[^"]*noindex/);
  assert.match(html, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/posicionamiento-web\/"/);
  assert.match(html, /property="og:url" content="https:\/\/ideamos\.com\.ar\/posicionamiento-web\/"/);
  assert.match(html, /"@id":"https:\/\/ideamos\.com\.ar\/posicionamiento-web\/#preguntas"/);
  assert.equal(sitemap.match(/<loc>https:\/\/ideamos\.com\.ar\/posicionamiento-web\/<\/loc>/g)?.length, 1);
});

test("Posicionamiento web usa su propio video y precarga el fotograma de portada", async () => {
  const html = await landing();
  const cover = html.match(/<section class="hero" id="inicio"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(cover);
  const video = "/media/seotest/posicionamiento.mp4";
  const poster = "/media/seotest/posicionamiento-poster.webp";
  assert.ok(cover.includes(`data-src="${video}"`));
  assert.ok(cover.includes(`poster="${poster}"`));
  assert.ok(html.includes(`rel="preload" href="${poster}"`));
  assert.doesNotMatch(html, /\/media\/hero(?:-av1|-poster)?\.(?:mp4|webp)/);
  for (const asset of [video, poster]) {
    assert.ok((await readFile(new URL("../out" + asset, import.meta.url))).length > 0);
  }
  for (const route of ["tiendas-online", "diseno-web-autoadministrable"]) {
    const html = await read(route + "/index.html");
    assert.match(html, /\/media\/hero\.mp4/);
    assert.doesNotMatch(html, /\/media\/seotest\//);
  }
  assert.match(cover, /Tus clientes te buscan\.[\s\S]*¿Aparece tu negocio\?/);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.equal(html.match(/ id="inicio"/g)?.length, 1);
  for (const anchor of ["contacto-servicio", "comparar"]) {
    assert.ok(cover.includes(`href="#${anchor}"`));
    assert.ok(html.includes(`id="${anchor}"`));
  }
  assert.doesNotMatch(html, /posicionamiento\/calle1774\.webp/);
});

test("Posicionamiento web compara los dos servicios con sus videos y enlaces propios", async () => {
  const html = await landing();
  const comparison = html.match(/<section [^>]*id="servicios"[\s\S]*?<\/section>/)?.[0];
  assert.ok(comparison);
  assert.doesNotMatch(comparison, /<img\b|data-circular-identity/);
  const columns = comparison.match(/<article\b[\s\S]*?<\/article>/g);
  assert.equal(columns?.length, 2);
  for (const [index, name, slug] of [[0, "SEO", "agencia-posicionamiento-seo"], [1, "Ads", "agencia-google-ads"]]) {
    const column = columns[index];
    const path = `media/seotest/Ideamos-${name}-Blanco`;
    assert.ok(column.includes(`/${path}.mp4"`));
    assert.ok(column.includes('poster="/media/seotest/busqueda-inicio.webp"'));
    assert.ok(column.includes(`/${slug}/"`));
    const service = index === 0 ? "SEO" : "Google Ads";
    assert.ok(column.includes(`>Quiero asesoramiento en ${service}</a>`));
    assert.match(column, /<h3\b[\s\S]*<p>[\s\S]*<video [^>]*preload="none"[\s\S]*<ul>[\s\S]*<a /);
    assert.equal(column.match(/<li>[^<]+<\/li>/g)?.length, 3);
    for (const ext of ["mp4", "webp"]) {
      const file = await readFile(new URL(`../out/${path}.${ext}`, import.meta.url));
      assert.ok(file.length > 0);
    }
  }
  assert.ok((await readFile(new URL("../out/media/seotest/busqueda-inicio.webp", import.meta.url))).length);
});

test("Posicionamiento web ofrece contacto directo al empezar la recomendación", async () => {
  const html = await landing();
  const quiz = html.match(/<section [^>]*id="orientacion"[\s\S]*?<\/section>/)?.[0];
  assert.ok(quiz);
  assert.match(quiz, /Recomendación en 3 pasos/);
  assert.match(quiz, /¿Cuándo necesitás clientes\?/);
  assert.equal(quiz.match(/aria-pressed="false"/g)?.length, 3);
  assert.equal(quiz.match(/<img\b/g)?.length ?? 0, 0);
  assert.equal(quiz.includes('href="#contacto-servicio">Quiero que me asesoren</a>'), true);
});

test("Posicionamiento web mantiene los rubros, resultados y enlace a SEO local en la simulación", async () => {
  const html = await landing();
  const simulation = html.match(/<section [^>]*id="comparar"[\s\S]*?id="diferencias"/)?.[0];
  assert.ok(simulation);
  assert.match(simulation, /Panadería[\s\S]*Bicicletería[\s\S]*Aire acondicionado/);
  assert.match(simulation, /Patrocinado[\s\S]*Orgánico[\s\S]*Maps/);
  assert.match(simulation, /#gestion">SEO local<\/a>/);
  assert.match(simulation, /id="google-maps"[\s\S]*?<\/p><a class="site-cta" href="#contacto-servicio">Quiero estar primero en Google<\/a>/);
  assert.equal(simulation.match(/aria-pressed=/g)?.length, 6);
  assert.match(simulation, /<aside aria-live="polite">/);
});

test("Posicionamiento web ofrece contacto y una llamada por WhatsApp debajo de la tabla", async () => {
  const html = await landing();
  const actions = html.match(/<table id="tabla-seo"[\s\S]*?<\/table>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(actions);
  assert.equal(actions.match(/<a /g)?.length, 2);
  assert.match(actions, /href="#contacto-servicio">Quiero posicionarme en Google<\/a>/);
  assert.match(decodeURIComponent(actions), /href="https:\/\/wa\.me\/\d+\?text=[^"]*agendar una llamada[^"]*">Agendar un llamado<\/a>/);
});

test("Posicionamiento web mantiene el gráfico interactivo y las ocho respuestas sin imágenes", async () => {
  const html = await landing();
  const trend = html.match(/<section [^>]*id="combinados"[\s\S]*?<\/section>/)?.[0];
  const faq = html.match(/<section [^>]*id="preguntas"[\s\S]*?<\/section>/)?.[0];
  assert.ok(trend && faq);
  assert.match(trend, /Estrategia combinada[\s\S]*Conversiones por mes - Ejemplo de muestra[\s\S]*Pausar Ads desde abril/);
  assert.match(trend, /aria-label="Pausar avance de los meses"/);
  assert.match(trend, /aria-label="Enero" aria-pressed="true"/);
  assert.doesNotMatch(trend, /visitas/i);
  assert.match(trend, /acordemos con vos\.<\/p><a class="site-cta" href="#contacto-servicio">Quiero estar primero en Google<\/a>/);
  assert.equal(trend.match(/aria-pressed=/g)?.length, 8);
  assert.doesNotMatch(faq, /<img\b/);
  assert.match(faq, /href="#contacto-servicio">Charlemos de tu proyecto<\/a>[\s\S]*seo-o-google-ads-donde-invertir\//);
  assert.equal(faq.match(/<details\b/g)?.length, 8);
  assert.equal(faq.match(/<dt>/g)?.length, 16);
  const data = JSON.parse(faq.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data.mainEntity.length, 8);
  for (const item of data.mainEntity) assert.ok(faq.includes("<summary>" + item.name));
});

test("Posicionamiento web suma el video al contacto y reutiliza en orden los tres módulos finales de la home", async () => {
  const html = await landing();
  const closing = html.slice(html.indexOf('<section id="contacto-servicio"'), html.indexOf('<footer class="editorial-footer"'));
  assert.doesNotMatch(html, /aria-label="Servicios y recursos relacionados"/);
  assert.match(closing, /id="propuesta"[\s\S]*?<video [^>]*preload="none"[^>]*>[\s\S]*?seotest\/asesoramiento\.mp4[\s\S]*?home-testimonials-title/);
  assert.doesNotMatch(html, /human\.mp4/);
  assert.match(closing, /home-testimonials-title[\s\S]*?id="logos-clientes"[\s\S]*?Contactanos y agendá una asesoría sin cargo[\s\S]*?videollamada-final\.webm/);
  assert.equal(html.match(/id="logos-clientes"/g)?.length, 1);
  assert.equal(closing.match(/data-src="[^"]*videollamada-final\.webm"/g)?.length, 1);
  for (const ext of ["mp4", "webp"]) {
    assert.ok((await readFile(new URL(`../out/media/seotest/asesoramiento.${ext}`, import.meta.url))).length);
  }
});

test("Posicionamiento web conserva la comparación y el contacto sin ilustraciones ni foto de fondo", async () => {
  const html = await landing();
  const table = html.match(/<div id="diferencias"[\s\S]*?<\/table>/)?.[0];
  const contact = html.match(/<section id="contacto-servicio"[\s\S]*?<\/section>/)?.[0];
  assert.ok(table && contact);
  assert.equal(table.match(/<th scope="row"/g)?.length, 5);
  assert.equal(table.includes('href="#orientacion">Ayudame a elegir'), false);
  assert.equal(table.match(/<img\b/g)?.length ?? 0, 0);
  assert.equal(contact.includes("posicionamiento/puerta"), false);
  assert.match(contact, /Hablemos de tu negocio\.[\s\S]*Tu web[\s\S]*Qué ofrecés y dónde/);
  assert.match(contact, /href="https:\/\/wa\.me\/[\s\S]*Consultar por WhatsApp/);
  assert.equal(contact.match(/<a\b/g)?.length, 1);
  assert.doesNotMatch(contact, /<button\b|<dialog\b|Consultar por email/);
});
