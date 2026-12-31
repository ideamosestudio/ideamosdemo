import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = path => readFile(new URL("../out/" + path, import.meta.url), "utf8");

test("SEO TEST usa una ruta propia y mantiene Posicionamiento como destino público", async () => {
  const [preview, original, home, sitemap] = await Promise.all([
    read("seotest/index.html"), read("posicionamiento-web/index.html"), read("index.html"), read("sitemap.xml"),
  ]);
  assert.match(preview, /<title>SEO TEST \| Ideamos<\/title>/);
  assert.match(preview, /aria-label="Navegación principal"/);
  assert.match(preview, /<main [^>]*data-native-scroll="always"/);
  assert.doesNotMatch(original, /data-native-scroll="always"/);
  assert.doesNotMatch(preview, /aria-label="En esta página"/);
  assert.match(original, /aria-label="En esta página"/);
  assert.match(preview, /name="robots" content="noindex, nofollow"/);
  assert.match(preview, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/seotest\/"/);
  assert.match(preview, /"@id":"https:\/\/ideamos\.com\.ar\/seotest\/#preguntas"/);
  assert.match(original, /rel="canonical" href="https:\/\/ideamos\.com\.ar\/posicionamiento-web\/"/);
  assert.doesNotMatch(original, /name="robots" content="noindex/);
  assert.match(sitemap, /\/posicionamiento-web\//);
  for (const html of [original, home, sitemap]) assert.doesNotMatch(html, /\/seotest\//);
});

test("SEO TEST usa su propio video y precarga el fotograma de portada", async () => {
  const [preview, original] = await Promise.all([read("seotest/index.html"), read("posicionamiento-web/index.html")]);
  const cover = preview.match(/<section class="hero" id="inicio"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(cover);
  const video = "/media/seotest/posicionamiento.mp4";
  const poster = "/media/seotest/posicionamiento-poster.webp";
  assert.ok(cover.includes(`data-src="${video}"`));
  assert.ok(cover.includes(`poster="${poster}"`));
  assert.ok(preview.includes(`rel="preload" href="${poster}"`));
  assert.doesNotMatch(preview, /\/media\/hero(?:-av1|-poster)?\.(?:mp4|webp)/);
  for (const asset of [video, poster]) {
    assert.ok((await readFile(new URL("../out" + asset, import.meta.url))).length > 0);
  }
  for (const route of ["tiendas-online", "diseno-web-autoadministrable"]) {
    const html = await read(route + "/index.html");
    assert.match(html, /\/media\/hero\.mp4/);
    assert.doesNotMatch(html, /\/media\/seotest\//);
  }
  assert.match(cover, /Tus clientes te buscan\.[\s\S]*¿Aparece tu negocio\?/);
  assert.equal(preview.match(/<h1\b/g)?.length, 1);
  assert.equal(preview.match(/ id="inicio"/g)?.length, 1);
  for (const anchor of ["contacto-servicio", "comparar"]) {
    assert.ok(cover.includes(`href="#${anchor}"`));
    assert.ok(preview.includes(`id="${anchor}"`));
  }
  assert.doesNotMatch(preview, /posicionamiento\/calle1774\.webp/);
  assert.match(original, /posicionamiento\/calle1774\.webp/);
});

test("SEO TEST compara los dos servicios con sus videos y enlaces propios", async () => {
  const [preview, original] = await Promise.all([read("seotest/index.html"), read("posicionamiento-web/index.html")]);
  const comparison = preview.match(/<section [^>]*id="servicios"[\s\S]*?<\/section>/)?.[0];
  assert.ok(comparison);
  assert.doesNotMatch(comparison, /<img\b|data-circular-identity/);
  const columns = comparison.match(/<article\b[\s\S]*?<\/article>/g);
  assert.equal(columns?.length, 2);
  for (const [index, name, slug] of [[0, "SEO", "agencia-posicionamiento-seo"], [1, "Ads", "agencia-google-ads"]]) {
    const column = columns[index];
    const path = `media/seotest/Ideamos-${name}-Blanco`;
    assert.ok(column.includes(`/${path}.mp4"`));
    assert.ok(column.includes(`/${path}.webp"`));
    assert.ok(column.includes(`/${slug}/"`));
    const service = index === 0 ? "SEO" : "Google Ads";
    assert.ok(column.includes(`>Quiero asesoramiento en ${service}</a>`));
    assert.ok(original.includes(`Conocer el servicio de ${service}`));
    assert.match(column, /<h3\b[\s\S]*<p>[\s\S]*<video [^>]*preload="none"[\s\S]*<ul>[\s\S]*<a /);
    assert.equal(column.match(/<li>[^<]+<\/li>/g)?.length, 3);
    for (const ext of ["mp4", "webp"]) {
      const file = await readFile(new URL(`../out/${path}.${ext}`, import.meta.url));
      assert.ok(file.length > 0);
    }
  }
  assert.doesNotMatch(original, /media\/seotest\//);
  assert.match(original, /organico\/taller-720\.webp/);
  assert.match(original, /portadas\/vidriera-ads-1080\.webp/);
});

test("Solo SEO TEST ofrece contacto directo al empezar la recomendación", async () => {
  for (const route of ["seotest", "posicionamiento-web"]) {
    const html = await read(route + "/index.html");
    const quiz = html.match(/<section [^>]*id="orientacion"[\s\S]*?<\/section>/)?.[0];
    assert.ok(quiz);
    assert.match(quiz, /Recomendación en 3 pasos/);
    assert.match(quiz, /¿Cuándo necesitás clientes\?/);
    assert.equal(quiz.match(/aria-pressed="false"/g)?.length, 3);
    assert.equal(quiz.match(/<img\b/g)?.length ?? 0, route === "seotest" ? 0 : 3);
    assert.equal(quiz.includes('href="#contacto-servicio">Quiero que me asesoren</a>'), route === "seotest");
  }
});

test("SEO TEST mantiene los rubros, resultados y enlace a SEO local en la simulación", async () => {
  const html = await read("seotest/index.html");
  const simulation = html.match(/<section [^>]*id="comparar"[\s\S]*?id="diferencias"/)?.[0];
  assert.ok(simulation);
  assert.match(simulation, /Panadería[\s\S]*Bicicletería[\s\S]*Aire acondicionado/);
  assert.match(simulation, /Patrocinado[\s\S]*Orgánico[\s\S]*Maps/);
  assert.match(simulation, /#gestion">SEO local<\/a>/);
  assert.match(simulation, /id="google-maps"[\s\S]*?<\/p><a class="site-cta" href="#contacto-servicio">Quiero estar primero en Google<\/a>/);
  assert.doesNotMatch(await read("posicionamiento-web/index.html"), /Quiero estar primero en Google/);
  assert.equal(simulation.match(/aria-pressed=/g)?.length, 6);
  assert.match(simulation, /<aside aria-live="polite">/);
});

test("SEO TEST ofrece contacto y una llamada por WhatsApp debajo de la tabla", async () => {
  const html = await read("seotest/index.html");
  const actions = html.match(/<table id="tabla-seo"[\s\S]*?<\/table>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(actions);
  assert.equal(actions.match(/<a /g)?.length, 2);
  assert.match(actions, /href="#contacto-servicio">Quiero posicionarme en Google<\/a>/);
  assert.match(decodeURIComponent(actions), /href="https:\/\/wa\.me\/\d+\?text=[^"]*agendar una llamada[^"]*">Agendar un llamado<\/a>/);
  assert.doesNotMatch(await read("posicionamiento-web/index.html"), /Quiero posicionarme en Google|Agendar un llamado/);
});

test("SEO TEST mantiene el gráfico interactivo y las ocho respuestas sin imágenes", async () => {
  const html = await read("seotest/index.html");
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

test("SEO TEST suma el video al contacto y reutiliza en orden los tres módulos finales de la home", async () => {
  const html = await read("seotest/index.html");
  const closing = html.slice(html.indexOf('<section id="contacto-servicio"'), html.indexOf('<footer class="editorial-footer"'));
  assert.doesNotMatch(html, /aria-label="Servicios y recursos relacionados"/);
  assert.match(await read("posicionamiento-web/index.html"), /aria-label="Servicios y recursos relacionados"/);
  assert.match(closing, /id="propuesta"[\s\S]*?<video [^>]*preload="none"[^>]*>[\s\S]*?seotest\/asesoramiento\.mp4[\s\S]*?home-testimonials-title/);
  assert.doesNotMatch(html, /human\.mp4/);
  assert.match(closing, /home-testimonials-title[\s\S]*?id="logos-clientes"[\s\S]*?Contactanos y agendá una asesoría sin cargo[\s\S]*?videollamada-final\.webm/);
  assert.equal(html.match(/id="logos-clientes"/g)?.length, 1);
  assert.equal(closing.match(/data-src="[^"]*videollamada-final\.webm"/g)?.length, 1);
  for (const ext of ["mp4", "webp"]) {
    assert.ok((await readFile(new URL(`../out/media/seotest/asesoramiento.${ext}`, import.meta.url))).length);
  }
});

test("SEO TEST conserva la comparación y el contacto sin ilustraciones ni foto de fondo", async () => {
  for (const route of ["seotest", "posicionamiento-web"]) {
    const html = await read(route + "/index.html");
    const table = html.match(/<div id="diferencias"[\s\S]*?<\/table>/)?.[0];
    const contact = html.match(/<section id="contacto-servicio"[\s\S]*?<\/section>/)?.[0];
    assert.ok(table && contact);
    assert.equal(table.match(/<th scope="row"/g)?.length, 5);
    assert.equal(table.includes('href="#orientacion">Ayudame a elegir'), route === "posicionamiento-web");
    assert.equal(table.match(/<img\b/g)?.length ?? 0, route === "seotest" ? 0 : 2);
    assert.equal(contact.includes("posicionamiento/puerta"), route === "posicionamiento-web");
    assert.match(contact, /Hablemos de tu negocio\.[\s\S]*Tu web[\s\S]*Qué ofrecés y dónde/);
    assert.match(contact, /href="https:\/\/wa\.me\/[\s\S]*Consultar por WhatsApp/);
    if (route === "seotest") {
      assert.equal(contact.match(/<a\b/g)?.length, 1);
      assert.doesNotMatch(contact, /<button\b|<dialog\b|Consultar por email/);
    } else {
      assert.match(contact, /aria-haspopup="dialog"[\s\S]*Consultar por email/);
    }
  }
});
