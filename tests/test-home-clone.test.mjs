import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const out = new URL("../out/", import.meta.url);

test("tiendatest intercala los proyectos de Diseño Web con la tienda y queda fuera del índice", async () => {
  const [shop, preview, design, sitemap] = await Promise.all([
    readFile(new URL("tiendas-online/index.html", out), "utf8"),
    readFile(new URL("tiendatest/index.html", out), "utf8"),
    readFile(new URL("diseno-web-autoadministrable/index.html", out), "utf8"),
    readFile(new URL("sitemap.xml", out), "utf8"),
  ]);
  const content = html => html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  assert.ok(content(preview));
  const projects = html => html.match(/<section class="statement [^>]+>[\s\S]*?<\/section>/g);
  assert.equal(projects(preview)?.length, 2);
  const [intro, second] = projects(preview);
  const designSecond = projects(design)[1];
  assert.match(designSecond, /Tu próximo cliente/);
  assert.match(second, /EL VALOR DEL DISEÑO/);
  assert.doesNotMatch(second, /data-circular-identity/);
  assert.match(second, /El mismo producto\..*El mismo precio\..*¿A quién le comprás\?/);
  assert.match(second, /<b>la confianza puede definir la venta\.<\/b>/);
  assert.match(second, /data-cylsa-tablet/);
  assert.match(second, /href="https:\/\/wa\.me\/\d+\?text=[^"]+">QUIERO QUE ME ASESOREN<\/a>/);
  assert.match(second, /cylsa-laptop-10500ms\.mp4/);
  const team = html => html.match(/<section [^>]*id="soluciones-digitales"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(team(preview));
  assert.match(team(preview), /UN EQUIPO DE ESPECIALISTAS/);
  assert.match(team(preview), /Tecnología y diseño.*para que <strong>vendas más<\/strong>.*con tu <strong>tienda online<\/strong>/);
  assert.match(team(preview), /QUIERO ASESORAMIENTO PARA MI TIENDA/);
  assert.equal(team(design), undefined);
  assert.match(content(preview), /id="web-sin-subtitulo"[\s\S]*id="soluciones-digitales"[\s\S]*id="web-sin-subtitulo-2"/);
  assert.equal((content(preview).match(/id="soluciones-digitales"/g) ?? []).length, 1);
  assert.match(intro, /aria-label="Tiendas Online" data-circular-identity/);
  assert.match(intro, /Tiendas que atrapan.*a primera vista e.*invitan a comprar/);
  assert.match(intro, /<b>darle valor a tu marca y ayudarte a vender más\.<\/b>/);
  assert.match(intro, /href="https:\/\/wa\.me\/[^"]+">QUIERO QUE ME ASESOREN<\/a>/);
  assert.doesNotMatch(design, /Tiendas que atrapan/);
  assert.equal(content(shop), content(preview));
  assert.doesNotMatch(shop, /name="robots" content="noindex/);
  const [cover, sections] = content(preview).split('</section>', 2);
  assert.match(cover, /id="inicio"/);
  assert.match(sections, /id="web-sin-subtitulo"/);
  assert.equal(content(preview).match(/<h1\b/g)?.length, 1);
  assert.match(cover, /<span>Hacemos de tu tienda online<\/span>\s*<span>tu mejor canal de ventas<\/span>/);
  assert.doesNotMatch(content(preview), /shops-intro|Del catálogo|sunglasses\.webp/);
  assert.match(content(preview), /class="shops-ecommerce [\s\S]*marketing-wilde-transparente\.webm[\s\S]*id="web-sin-subtitulo-2"[\s\S]*id="soluciones-tienda"/);
  assert.doesNotMatch(content(preview), /#ejemplos|Tiendas online de nuestros clientes/);
  assert.match(content(shop), /id="ejemplos"/);
  assert.match(content(preview), /marketing-wilde-transparente\.webm/);
  assert.ok((await readFile(new URL("media/marketing-wilde-transparente-poster.webp", out))).length > 0);
  assert.match(cover, /href="#portfolio"><span>Ver portfolio/);
  assert.match(content(preview), /id="portfolio"[\s\S]*Proyectos que hablan por nosotros[\s\S]*class="home-testimonials"/);
  assert.match(content(shop), /id="portfolio-title"/);
  assert.match(content(preview), /service-faq__contact site-cta site-cta-outline site-cta-outline-light/);
  const expandedFAQ = /<details class="service-faq__item"[^>]*\bopen\b/;
  assert.doesNotMatch(content(preview), expandedFAQ);
  assert.doesNotMatch(content(shop), expandedFAQ);
  assert.match(content(preview), /id="portfolio"[\s\S]*id="preguntas-frecuentes"[\s\S]*class="home-testimonials"/);
  assert.match(preview, /name="robots" content="noindex, nofollow"/);
  assert.match(preview, /rel="canonical" href="https:\/\/ideamos.com.ar\/tiendatest\/"/);
  assert.doesNotMatch(sitemap, /tiendatest/);
});

test("la portada se indexa y las dos rutas de prueba permanecen fuera del índice", async () => {
  const [home, clone, preview, sitemap] = await Promise.all([
    readFile(new URL("index.html", out), "utf8"),
    readFile(new URL("test/index.html", out), "utf8"),
    readFile(new URL("hometest/index.html", out), "utf8"),
    readFile(new URL("sitemap.xml", out), "utf8"),
  ]);

  assert.match(home, /<meta name="robots" content="index, follow"/);
  assert.doesNotMatch(home, /<title>HOME TEST/);
  assert.match(preview, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(preview, /<title>HOME TEST \| Ideamos<\/title>/);
  assert.doesNotMatch(sitemap, /\/hometest\//);
  assert.doesNotMatch(home, /href="[^"]*\/hometest\/?"/i);
  assert.match(home, /<span id="web" class="statement-anchor"/);
  assert.match(home, /<section class="statement white-section shared-section-bg" id="google"/);
  assert.match(clone, /class="statement white-section shared-section-bg" id="web"/);
  assert.match(clone, /class="google-scene white-section shared-section-bg" id="google"/);
  for (const marker of [
    'class="hero" id="inicio"',
    'class="ecommerce white-section shared-section-bg" id="tiendas"',
  ]) {
    assert.ok(home.includes(marker), `la home debe contener ${marker}`);
    assert.ok(clone.includes(marker), `el clon debe contener ${marker}`);
  }

  assert.match(clone, /<meta name="robots" content="noindex, nofollow"\/>/);
  assert.match(clone, /Creamos sitios webs<\/b> que convierten <b>visitas en consultas y ventas\.<\/b>/);
  assert.match(clone, /Diseño web y marketing digital para <span>tu empresa<\/span>/);
  assert.doesNotMatch(clone, /Diseño web y marketing digital para <span>tu empresa\.<\/span>/);
  assert.doesNotMatch(clone, /Más confianza\. Más consultas\. Más ventas\./);
  assert.match(clone, /statement-copyblock module-base statement-copyblock--without-support/);
  const cloneStatementTag = clone.match(/<section class="statement white-section shared-section-bg"[^>]*>/)?.[0] ?? "";
  const homeStatementTag = home.match(/<section class="statement white-section shared-section-bg"[^>]*>/)?.[0] ?? "";
  assert.doesNotMatch(cloneStatementTag, /data-premium-reveal/);
  assert.doesNotMatch(homeStatementTag, /data-premium-reveal/);
  assert.doesNotMatch(clone, /Liderá Google/);
  assert.match(clone, /google-content module-base google-content--without-support/);
  assert.match(clone, /google-title-line">Convertimos tu web<\/span><span class="google-title-line">en una máquina de<\/span><span class="google-title-line">crear leads y ventas<\/span>/);
  assert.doesNotMatch(clone, /máquina de generar tráfico/);
  assert.match(clone, /Llegamos a <b>quienes ya buscan lo que ofrecés en Google\.<\/b>/);
  assert.match(clone, /Atraemos <b>clientes que ya están decididos a comprar\.<\/b>/);
  assert.match(clone, /Convertimos búsquedas en Google en <b>consultas y ventas\.<\/b>/);
  assert.match(clone, /<b>Contactanos hoy y te asesoramos\.<\/b>/);
  assert.doesNotMatch(home, /Creamos sitios webs/);
  assert.match(home, /Diseño web y marketing digital para <span>tu empresa<\/span>/);
  assert.match(home, /Webs que <b>transmiten autoridad<\/b> y convierten <b>visitas en consultas\.<\/b>/);
  assert.match(home, /Tiendas que atrapan/);
  assert.match(home, /QUIERO AGENDAR UNA LLAMADA/);
  assert.match(home.replace(/<[^>]+>/g, ""), /Convertimos tu web en una máquina de generar tráfico, consultas y ventas/);
  assert.doesNotMatch(home, /Llegamos a <b>quienes ya buscan/);
  assert.doesNotMatch(sitemap, /\/test\//i);
  assert.doesNotMatch(home, /href="[^"]*\/test\/?"/i);
});

test("la página de prueba aplica su sistema visual sin cargar componentes 3D", async () => {
  const [home, clone] = await Promise.all([
    readFile(new URL("index.html", out), "utf8"),
    readFile(new URL("test/index.html", out), "utf8"),
  ]);

  assert.doesNotMatch(home, /test-experiment-page|test-phone-3d/);
  assert.doesNotMatch(clone, /test-experiment-page|test-phone-3d|test-tablet-3d/);

  const [page, layout, styles, enhancements] = await Promise.all([
    readFile(new URL("../app/test/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/test/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/test/test.css", import.meta.url), "utf8"),
    readFile(new URL("../components/HomeClientEnhancements.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(page, /className="test-page"/);
  assert.doesNotMatch(page, /TestPhone|TestTablet/);
  assert.match(layout, /test\.css/);
  assert.match(styles, /--test-content-width:\s*1180px/);
  assert.match(styles, /--test-dark-surface:\s*#000/);
  assert.match(styles, /--test-directory-surface:\s*#242424/);
  assert.match(styles, /\.service-directory\s*\{[^}]*background:\s*var\(--test-directory-surface\)\s*!important/s);
  assert.match(styles, /\.pdw-section\s*\{[^}]*background:\s*var\(--test-dark-surface\)\s*!important/s);
  assert.match(styles, /\.drift-wall-stage::before,\s*\n#site-root \.test-page \.pdw-section \.drift-wall-stage::after\s*\{[^}]*height:\s*clamp\(96px, 12vw, 170px\)/s);
  assert.match(styles, /\.pdw-section > \.pdw-heading\s*\{[^}]*left:\s*50%\s*!important[^}]*width:\s*100vw\s*!important[^}]*justify-items:\s*center\s*!important[^}]*transform:\s*translateX\(-50%\)\s*!important/s);
  assert.match(styles, /\.pdw-heading > :is\(p, h2, span\)\s*\{[^}]*width:\s*fit-content\s*!important[^}]*justify-self:\s*center\s*!important[^}]*text-align:\s*center\s*!important/s);
  assert.match(styles, /--test-title-size:/);
  assert.match(styles, /\.happy-clients-avatars\s*\{[^}]*display:\s*none\s*!important/s);
  assert.match(styles, /\.statement \.module-base-copy__group \+ \.module-base-copy__group\s*\{[^}]*margin-top:\s*0\s*!important/s);
  assert.match(styles, /font-family:\s*"Roboto", Arial, sans-serif\s*!important/);
  assert.match(styles, /TYPO 01 — web-impact module, desktop only/);
  assert.match(styles, /@media \(min-width:\s*901px\)\s*\{[\s\S]*--test-inline:\s*max\(48px, calc\(\(100vw - var\(--test-content-width\)\) \/ 2\)\)/);
  assert.match(styles, /@media \(min-width:\s*981px\)[\s\S]*\.home-services-grid > \.statement/);
  assert.match(styles, /\.home-services-grid > \.statement\s*\{[^}]*align-items:\s*center\s*!important/s);
  assert.match(styles, /\.home-page \.statement \.happy-clients\s*\{[^}]*height:\s*19\.5px[^}]*margin:\s*0 0 24px/s);
  assert.match(styles, /\.statement h2\s*\{[^}]*font-size:\s*clamp\(32px, 3\.4vw, 46px\)[^}]*line-height:\s*1\.07/s);
  assert.match(styles, /\.statement \.orange-cta\s*\{[^}]*width:\s*322px[^}]*min-height:\s*58px/s);
  assert.doesNotMatch(styles, /data-premium-reveal|is-premium-visible/);
  assert.doesNotMatch(enhancements, /premiumObserver|is-premium-visible/);
  assert.match(styles, /Desktop: compact the complete benefit blocks by 35%[\s\S]*@media \(min-width: 1101px\)[\s\S]*\.shop-column\s*\{[^}]*grid-template-rows:\s*repeat\(4, max-content\)\s*!important[^}]*row-gap:\s*20\.8px\s*!important[^}]*align-content:\s*center\s*!important/s);
  assert.match(styles, /@media \(min-width: 1101px\)[\s\S]*\.shop-column article\s*\{[^}]*padding-block:\s*19\.5px\s*!important/s);
  assert.match(styles, /\.statement-copyblock--without-support h2\s*\{[^}]*margin-bottom:\s*28px\s*!important/s);
  assert.match(styles, /\.google-content--without-support h2\s*\{[^}]*margin-bottom:\s*28px\s*!important/s);
  assert.match(styles, /@media \(min-width: 901px\)[\s\S]*\.google-title-line\s*\{[^}]*white-space:\s*nowrap/s);
  assert.match(styles, /\.google-content--without-support \.module-base-copy__group \+ \.module-base-copy__group\s*\{[^}]*margin-top:\s*0\s*!important/s);
  assert.match(styles, /@media \(min-width: 981px\)[\s\S]*\.statement-copyblock\s*\{[^}]*top:\s*-12px\s*!important/s);
  assert.match(styles, /TYPO 02 — requested TEST typography/);
  assert.match(styles, /\.service-directory__description,[\s\S]*\.home-advisory \.human-copy > span,[\s\S]*font-size:\s*16px\s*!important[\s\S]*line-height:\s*26\.5px\s*!important/);
  assert.match(styles, /Match every white-module paragraph to the advisory section[\s\S]*\.ecommerce \.shop-column p,[\s\S]*\.home-advisory \.human-copy > span[\s\S]*color:\s*#333\s*!important/);
  assert.match(styles, /\.home-advisory \.human-copy > span[\s\S]*:is\(b, strong\)[\s\S]*color:\s*#111\s*!important[\s\S]*font-weight:\s*700\s*!important[\s\S]*-webkit-text-stroke:\s*0\s*!important/);
  assert.match(styles, /\.contact-main > p:first-child[\s\S]*font-size:\s*13px\s*!important[\s\S]*letter-spacing:\s*5\.46px\s*!important/);
  assert.match(styles, /@media \(min-width:\s*701px\)[\s\S]*\.ecommerce \.section-heading h2,[\s\S]*\.pdw-heading h2,[\s\S]*\.contact-main h2[\s\S]*font-size:\s*46px\s*!important[\s\S]*letter-spacing:\s*-1\.15px\s*!important/);
  assert.doesNotMatch(styles, /\.(?:home-testimonials|contact-card)\b/);
  assert.doesNotMatch(styles, /\.test-page\s+\.hero\b/);
  assert.doesNotMatch(styles, /\.test-page\s+footer\b/);
});
