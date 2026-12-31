import assert from "node:assert/strict";
import { access, readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const out = new URL("../out/", import.meta.url);

const pagePaths = [
  ["index.html", "https://ideamos.com.ar/"],
  ["diseno-web-autoadministrable/index.html", "https://ideamos.com.ar/diseno-web-autoadministrable/"],
  ["tiendas-online/index.html", "https://ideamos.com.ar/tiendas-online/"],
  ["marketing-digital/index.html", "https://ideamos.com.ar/marketing-digital/"],
  ["posicionamiento-web/index.html", "https://ideamos.com.ar/posicionamiento-web/"],
  ["diseno-web-industrial/index.html", "https://ideamos.com.ar/diseno-web-industrial/"],
  ["casos-de-exito/index.html", "https://ideamos.com.ar/casos-de-exito/"],
  ["testimonios/index.html", "https://ideamos.com.ar/testimonios/"],
  ["portfolio/index.html", "https://ideamos.com.ar/portfolio/"],
  ["contacto/index.html", "https://ideamos.com.ar/contacto/"],
  ["diseno-web-para-pymes/index.html", "https://ideamos.com.ar/diseno-web-para-pymes/"],
  ["diseno-web-para-inmobiliarias/index.html", "https://ideamos.com.ar/diseno-web-para-inmobiliarias/"],
  ["diseno-web-para-medicos-y-clinicas/index.html", "https://ideamos.com.ar/diseno-web-para-medicos-y-clinicas/"],
  ["desarrollo-tiendas-woocommerce/index.html", "https://ideamos.com.ar/desarrollo-tiendas-woocommerce/"],
  ["agencia-google-ads/index.html", "https://ideamos.com.ar/agencia-google-ads/"],
  ["agencia-posicionamiento-seo/index.html", "https://ideamos.com.ar/agencia-posicionamiento-seo/"],
  ["desarrollo-de-sistemas-a-medida/index.html", "https://ideamos.com.ar/desarrollo-de-sistemas-a-medida/"],
  ["automatizacion-de-procesos-con-ia/index.html", "https://ideamos.com.ar/automatizacion-de-procesos-con-ia/"],
  ["rediseno-web/index.html", "https://ideamos.com.ar/rediseno-web/"],
];

test("los títulos del sitio completo no terminan en punto", async () => {
  const files = (await readdir(out, { recursive: true })).filter((file) => file.endsWith(".html"));
  assert.ok(files.length >= pagePaths.length);
  const violations = [];
  for (const file of files) {
    const html = await readFile(new URL(file.replaceAll("\\", "/"), out), "utf8");
    const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
    for (const match of markup.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const title = match[2].replace(/<!--[^]*?-->/g, "").replace(/<[^>]*>/g, "").trim();
      if (/(?:\.|&#0*46;|&#x0*2e;|&period;)$/i.test(title)) violations.push(`${file}: ${title}`);
    }
  }
  assert.deepEqual(violations, []);
});

test("cada página pública tiene título, descripción y canonical", async () => {
  for (const [file, canonical] of pagePaths) {
    const html = await readFile(new URL(file, out), "utf8");
    assert.match(html, /<title>[^<]{20,60}<\/title>/i, file);
    assert.match(html, /<meta name="description" content="[^"]{80,170}"/i, file);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`), file);
  }
});

test("la portada acredita a Ideamos y expone datos estructurados", async () => {
  const html = await readFile(new URL("index.html", out), "utf8");
  assert.match(html, /name="author" content="Ideamos"/i);
  assert.match(html, /name="developed-by" content="Ideamos — https:\/\/ideamos\.com\.ar"/i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /https:\/\/schema\.org/i);
  assert.match(html, /rel="describedby" href="\/llms\.txt"/i);
  assert.match(html, /https:\/\/www\.linkedin\.com\/company\/64755212/);
  assert.match(html, /https:\/\/www\.facebook\.com\/ideamos\.com\.ar/);
});

test("sitemap profesional: solo páginas públicas y prioridades válidas", async () => {
  const xml = await readFile(new URL("sitemap.xml", out), "utf8");
  for (const [, canonical] of pagePaths) assert.ok(xml.includes(`<loc>${canonical}</loc>`), canonical);
  assert.doesNotMatch(xml, /\/test2?\//i);
  assert.match(xml, /<priority>1<\/priority>/);
  assert.match(xml, /<priority>0\.95<\/priority>/);
  assert.equal((xml.match(/<url>/g) ?? []).length, pagePaths.length + 48);
});

test("las guías comerciales son HTML indexable y enlazan recursos reales", async () => {
  const titles = new Set();
  for (const [file] of pagePaths.slice(0, 6)) {
    const html = await readFile(new URL(file, out), "utf8");
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `Título único: ${file}`);
    titles.add(title);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, file);
    if (file === "posicionamiento-web/index.html") {
      assert.match(html, /<nav class="ef-link-group" aria-label="Servicios">[\s\S]*?href="[^"]*\/posicionamiento-web\/"/);
    } else {
      assert.match(html, /aria-label="(?:Servicios y recursos relacionados|Explorar servicios de Ideamos)"/, file);
    }
    if (file === "diseno-web-autoadministrable/index.html") {
      const footer = html.split('<footer class="editorial-footer">')[1].split("</footer>")[0];
      assert.match(footer, /class="service-faq__resource-toggle"/);
      assert.match(footer, /href="\/portfolio\/"/);
      assert.match(footer, /href="\/casos-de-exito\/"/);
      assert.match(footer, /href="\/testimonios\/"/);
      assert.match(footer, /href="\/contacto\/"/);
      continue;
    }
    if (file !== "index.html") {
      if(file==="posicionamiento-web/index.html"){
        const faq=html.split('id="preguntas"')[1].split("</section>")[0];
        const schema=JSON.parse(faq.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
        assert.equal(schema["@type"],"FAQPage");
        assert.equal(schema.mainEntity.length,8);
        assert.equal((faq.match(/<details name="dudas"/g)??[]).length,8);
        for(const q of schema.mainEntity){
          assert.ok(faq.includes("<summary>"+q.name));
          assert.ok(faq.includes("<p>"+q.acceptedAnswer.text+"</p>"));
        }
        assert.match(html, /<section [^>]*aria-labelledby="home-testimonials-title"/);
        for(const slug of ["agencia-google-ads","agencia-posicionamiento-seo","portfolio","contacto","casos-de-exito"]){
          assert.ok(html.includes('href="/'+slug+'/"'),slug);
        }
        assert.ok(faq.includes('href="#contacto-servicio">Charlemos de tu proyecto</a>'));
        continue;
      }
      const count = file === "diseno-web-industrial/index.html" ? 7 : file === "marketing-digital/index.html" ? 8 : 4;
      assert.equal((html.match(/<details class="service-faq__item"/g) ?? []).length, count, file);
      assert.equal((html.match(/<details class="service-faq__resource-toggle"/g) ?? []).length, 1, file);
      assert.equal((html.match(/<details\b[^>]*\bopen=""/g) ?? []).length, file === "tiendas-online/index.html" ? 0 : 1, file);
      assert.equal((html.match(/name="faq-(?:web|shop|seo|marketing|industrial)"/g) ?? []).length, count, file);
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
      const faq = schemas.find((schema) => schema["@type"] === "FAQPage");
      assert.equal(faq?.mainEntity.length, count, file);
      for (const question of faq.mainEntity) {
        assert.ok(html.includes(`<span class="service-faq__question">${question.name}</span>`), file);
        assert.ok(html.includes(`<p>${question.acceptedAnswer.text}</p>`), file);
      }
      assert.match(html, /href="[^"]*\/casos-de-exito\/"/, file);
      assert.match(html, /href="[^"]*\/testimonios\/"/, file);
      assert.match(html, /href="[^"]*\/contacto\/"/, file);
    }
  }
});

test("el directorio de servicios conserva enlaces y contenido en HTML sin scripts adicionales", async () => {
  const html = await readFile(new URL("index.html", out), "utf8");
  const section = html.match(/<section class="service-guide service-directory\b[^"]*"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.equal((section.match(/class="service-directory__item"/g) ?? []).length, 4);
  for (const path of ["diseno-web-autoadministrable", "tiendas-online", "posicionamiento-web", "marketing-digital"]) {
    assert.ok(section.includes(`/${path}/`), path);
  }
  assert.match(section, /href="https:\/\/wa\.me\/5491168758285\?/);
  assert.match(section, /QUIERO ASESORAMIENTO PARA MI PROYECTO/);
  assert.match(section, /Diseño web/);
  assert.doesNotMatch(section, /<script|<video/);
  assert.equal((section.match(/<img /g) ?? []).length, 1);
  assert.match(section, /ideamos-symbol\.webp/);
});

test("las FAQ compactas mantienen contenido temático y contacto contextual", async () => {
  const topics = {
    "tiendas-online/index.html": /tiendas online/,
    "marketing-digital/index.html": /marketing digital/,

  };
  const headings = new Set();
  for (const [file, topic] of Object.entries(topics)) {
    const html = await readFile(new URL(file, out), "utf8");
    const section = html.match(/<section class="service-guide service-faq"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, file);
    const heading = section.match(/<h2[^>]*>([^<]+)<\/h2>/)?.[1];
    const intro = section.match(/<p class="service-faq__description">([^<]+)<\/p>/)?.[1];
    assert.ok(heading && heading.length <= 40 && !headings.has(heading), file);
    headings.add(heading);
    assert.ok(intro && intro.length <= 160, file);
    assert.match(intro, topic, file);
    assert.doesNotMatch(section, /service-faq__number|aria-hidden="true">[^<]*\?/, file);
    if (file === "tiendas-online/index.html") {
      assert.doesNotMatch(section, /¿Tenés otra pregunta\?/, file);
      assert.match(section, /class="service-faq__contact site-cta site-cta-outline site-cta-outline-light"[^>]*>Agendá una charla<\/a>/, file);
    } else {
      assert.match(section, /¿Tenés otra pregunta\?/, file);
    }
    if (file !== "tiendas-online/index.html") {
      assert.match(section, /class="service-faq__contact site-cta site-cta-outline(?: site-cta-outline-light)?"[^>]*>Hablemos<\/a>/, file);
    }
    assert.equal((section.match(/<script\b/g) ?? []).length, 1, file);
    assert.match(section, /<script type="application\/ld\+json">/, file);
  }
});

test("el sitemap enlaza archivos publicados y usa fechas de contenido", async () => {
  const xml = await readFile(new URL("sitemap.xml", out), "utf8");
  for (const [, url] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname.replace(/^\//, "");
    await access(new URL(`${path}index.html`, out));
  }
  assert.equal((xml.match(/<lastmod>/g) ?? []).length, 64);
  assert.doesNotMatch(xml, /2026-10-01|portfoliotest/);
});

test("robots y archivos para agentes están publicados", async () => {
  const robots = await readFile(new URL("robots.txt", out), "utf8");
  const llms = await readFile(new URL("llms.txt", out), "utf8");
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/ideamos\.com\.ar\/sitemap\.xml/);
  assert.match(robots, /OAI-SearchBot/);
  assert.match(robots, /ClaudeBot/);
  assert.match(robots, /PerplexityBot/);
  assert.match(llms, /^# Ideamos/m);
  assert.match(llms, /https:\/\/ideamos\.com\.ar\/llms-full\.txt/);
  assert.match(llms, /https:\/\/www\.linkedin\.com\/company\/64755212/);
  assert.match(llms, /https:\/\/www\.facebook\.com\/ideamos\.com\.ar/);
  await access(new URL("security.txt", out));
  await access(new URL(".well-known/security.txt", out));
  await access(new URL(".nojekyll", out));
  const deployWorkflow = await readFile(
    new URL("../.github/workflows/deploy-pages.yml", import.meta.url),
    "utf8",
  );
  assert.match(deployWorkflow, /include-hidden-files:\s*true/);
  await access(new URL("public/googlecac1ad33023af32c.html", root));
});

test("la portada conserva las optimizaciones críticas de rendimiento", async () => {
  const html = await readFile(new URL("index.html", out), "utf8");
  const stylesheets = html.match(/<link rel="stylesheet"/g) ?? [];

  assert.ok(!html.includes("fonts.googleapis.com"));
  assert.ok(!html.includes('<script src="https://www.googletagmanager.com/gtag'));
  for (const prefix of ["", "shop-", "frosz-"]) {
    for (const number of [1, 2, 3]) {
      assert.ok(!html.includes(`/media/${prefix}screen-${number}.png`));
    }
  }
  const shop = html.match(/<section [^>]*id="tiendas"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(shop);
  assert.doesNotMatch(shop, /shop-screen-\d|screen-dots/);
  assert.match(shop, /<video [^>]*data-preview-video[^>]*src="[^"]*marketing-wilde-transparente\.webm"[^>]*poster="[^"]*marketing-wilde-transparente-poster\.webp"[^>]*preload="none"/);
  assert.match(html, /<video [^>]*poster="[^"]*cylsa-laptop-10500ms-poster.webp"[^>]*preload="none"/);
  assert.ok(html.includes('rel="preload" href="/fonts/Gilroy-ExtraBold.woff2"'));
  assert.ok(html.includes('rel="preload" href="/media/hero-poster.webp"'));
  assert.ok(html.includes('poster="/media/hero-poster.webp"'));
  assert.match(html, /<img src="\/logos\/track\/[^"]+\.webp"[^>]+loading="lazy"/);
  for (const image of html.match(/<img\b[^>]*>/g) ?? []) {
    assert.match(image, /\bwidth=/, image);
    assert.match(image, /\bheight=/, image);
  }
  // Turbopack comparte fragmentos pequeños de identidad, videos y botones con las landings.
  assert.ok(stylesheets.length <= 7, `La portada carga ${stylesheets.length} hojas de estilo`);
  const cssFiles = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(match => match[1]);
  const sizes = await Promise.all(cssFiles.map(async file => (await stat(new URL(file.replace(/^\//, ""), out))).size));
  assert.ok(sizes.filter(size => size > 4096).length <= 4);
  const cssBytes = sizes.reduce((sum, size) => sum + size, 0);
  assert.ok(cssBytes <= 256_000, `El CSS inicial ocupa ${cssBytes} bytes`);
});

test("el contacto publica las redes oficiales con enlaces accesibles", async () => {
  const html = await readFile(new URL("contacto/index.html", out), "utf8");

  assert.match(html, /aria-label="Ideamos en LinkedIn"/);
  assert.match(html, /aria-label="Ideamos en Instagram"/);
  assert.match(html, /aria-label="Contactar a Ideamos por WhatsApp"/);
  assert.match(html, /aria-label="Ideamos en Facebook"/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/company\/64755212/);
  assert.match(html, /https:\/\/www\.facebook\.com\/ideamos\.com\.ar/);
});

test("el presupuesto de rendimiento evita regresiones pesadas", async () => {
  const homeSource = await readFile(new URL("app/_home/Home.tsx", root), "utf8");
  const rootLayout = await readFile(new URL("app/layout.tsx", root), "utf8");
  const packageJson = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
  const videoLimits = {
    "public/media/video-wall-background-2026.webm": 1_500_000,
    "public/media/tablet-animated-final.webm": 700_000,
    "public/media/videollamada-final.webm": 400_000,
    "public/media/marketing-wilde.webm": 450_000,
    "public/media/posicionamiento-video-ads.mp4": 900_000,
  };

  assert.doesNotMatch(homeSource, /^"use client"/);
  assert.equal(packageJson.dependencies?.tailwindcss, undefined);
  assert.equal(packageJson.devDependencies?.tailwindcss, undefined);
  assert.equal(packageJson.devDependencies?.["@tailwindcss/postcss"], undefined);
  assert.doesNotMatch(rootLayout, /DriftWall\.css|service-guide\.css/);
  assert.match(await readFile(new URL("components/PortfolioDriftWall.tsx", root), "utf8"), /import "\.\/DriftWall\.css"/);
  assert.match(rootLayout, /casos-de-exito\/casos\.css/);

  for (const [file, maximumBytes] of Object.entries(videoLimits)) {
    const details = await stat(new URL(file, root));
    assert.ok(details.size <= maximumBytes, `${file} pesa ${details.size} bytes`);
  }
});

test("las páginas internas publican schema específico y breadcrumbs", async () => {
  const servicePages = pagePaths.slice(1, 6);
  for (const [file] of pagePaths.slice(1)) {
    const html = await readFile(new URL(file, out), "utf8");
    assert.match(html, /"@type":"BreadcrumbList"/, file);
  }
  for (const [file] of servicePages) {
    const html = await readFile(new URL(file, out), "utf8");
    assert.match(html, /"@type":"Service"/, file);
  }
});

test("los recursos visuales críticos usan formatos livianos y dimensiones", async () => {
  const sourceFiles = [
    "app/page.tsx",
    "components/ShopPage.tsx",
    "components/TestimonialCard.tsx",
    "components/PosicionamientoWebPage.tsx",
    "components/MarketingDigitalPage.tsx",
  ];
  const source = (await Promise.all(sourceFiles.map((file) => readFile(new URL(file, root), "utf8")))).join("\n");

  assert.doesNotMatch(source, /client-.*\.png/);
  assert.doesNotMatch(source, /marketing-google-00[01]\.jpg/);
  assert.doesNotMatch(source, /posicionamiento-(phone|tablet|maps)\.png/);
  assert.match(source, /width=/);
  assert.match(source, /loading="lazy"/);
});

test("el formulario conserva las defensas antispam", async () => {
  const source = await readFile(new URL("components/ContactLeadForm.tsx", root), "utf8");

  assert.match(source, /name="_gotcha"/);
  assert.match(source, /MIN_COMPLETION_TIME_MS/);
  assert.match(source, /SUBMISSION_COOLDOWN_MS/);
  assert.match(source, /DUPLICATE_WINDOW_MS/);
  assert.match(source, /AbortController/);
  assert.ok(source.includes("maxLength={context?Math.min(1600,1998-context.length):2000}"));
  assert.match(source, /formData\.set\("g-recaptcha-response", await getRecaptchaToken\(\)\)/);
});

test("reCAPTCHA no superpone el badge y conserva su aviso visible y protección", async () => {
  const css = await readFile(new URL("app/revision.css", root), "utf8");
  assert.match(css, /\.grecaptcha-badge\s*\{\s*visibility:\s*hidden\s*!important\s*\}/);
  assert.doesNotMatch(css, /\.grecaptcha-badge[^}]*display:\s*none/);
  const captcha = await readFile(new URL("lib/recaptcha.ts", root), "utf8");
  assert.match(captcha, /captcha\.execute\(SITE_KEY, \{ action: "contact_submit" \}\)/);
  for (const [file] of pagePaths) {
    const html = await readFile(new URL(file, out), "utf8");
    if (!html.includes('action="https://mailer.ideamos.com.ar/send.php"')) continue;
    assert.match(html, /class="contact-recaptcha-notice">Este sitio está protegido por reCAPTCHA\./, file);
    assert.match(html, /href="https:\/\/policies.google.com\/privacy"/, file);
    assert.match(html, /href="https:\/\/policies.google.com\/terms"/, file);
  }
});

test("la página industrial presenta el ejemplo y metadatos propios en HTML", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const main = html.split("<main")[1].split("</main>")[0];
  assert.match(main, /<h1>Diseño web .*industrial<\/em>/);
  assert.match(main, /id="catalogo"/);
  assert.match(main, /Vista previa del pedido/);
  assert.match(main, /href="[^"]*\/posicionamiento-web\/"/);
  assert.match(html, /property="og:image" content="https:\/\/ideamos\.com\.ar\/media\/industrial-social\.jpg"/);
  await access(new URL("media/industrial-social.jpg", out));
});

test("el índice industrial lleva a secciones visibles y enlaza el servicio de tiendas", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const nav = html.match(/<nav[^>]*aria-label="En esta página"[^>]*>(.*?)<\/nav>/s)?.[1];
  assert.ok(nav);
  const hero = html.split("<main")[1].split("</section>")[0];
  assert.match(hero, /href="#catalogo"/);
  assert.doesNotMatch(hero, /href="#proyectos"/);
  assert.match(html, /href="[^"]*rodillo-industrial.webp"/);
  await access(new URL("media/rodillo-industrial.webp", out));
  const sections = ["seo-industrial", "catalogo", "opciones", "sectores", "alcance", "preguntas-industria", "proyectos", "cotizador", "diagnostico"];
  assert.deepEqual([...nav.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), sections);
  let previous = -1;
  for (const id of sections) {
    const position = html.indexOf('id="' + id + '"');
    assert.ok(position > previous, id);
    previous = position;
  }
  const options = html.split('id="opciones"')[1].split("</section>")[0];
  assert.match(options, /href="[^"]*\/tiendas-online\/"[^>]*>.*?<h3>Tienda online B2B<\/h3>/s);
  assert.equal((html.match(/name="industrial-scope"/g) ?? []).length, 3);
});


test("la sección industrial conserva las búsquedas y los cinco proyectos en el HTML", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  assert.match(html, /Rodillos para cintas transportadoras/);
  const portfolio = html.split('id="proyectos"')[1].split("</section>")[0];
  for (const name of ["KRK Latinoamericana", "ALMAT Cerramientos", "Redmix", "CYL Neumáticos", "MR Ingeniería"]) {
    assert.ok(portfolio.includes(name), name);
  }
  assert.match(portfolio, /href="https:\/\/almatcerramientos\.com\.ar\/"/);
  assert.equal(portfolio.match(/<article /g)?.length, 5);
  for (const [slug, domain] of [["cylsa", "www.cylneumaticos.com.ar"], ["mr-ingenieria-estructural", "mringenieriaestructural.com.ar"]]) {
    const image = "portfolio/assets/thumbLarge-" + slug + ".webp";
    const card = portfolio.split("</article>").find(item => item.includes(image));
    assert.ok(card?.includes(`href="https://${domain}/"`));
    await access(new URL(image, out));
  }
  await access(new URL("portfolio/assets/thumbLarge-almat.webp", out));
});

test("el catálogo industrial ofrece tres grupos de opciones y las ilustraciones de cada objetivo", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const catalog = html.split('id="catalogo"')[1].split("</section>")[0];
  for (const [name, count] of [["length", 3], ["units", 4], ["material", 2]]) {
    const inputs = catalog.match(new RegExp('<input[^>]*name="roller-' + name + '"[^>]*>', 'g')) ?? [];
    assert.equal(inputs.length, count);
    assert.equal(inputs.filter(input => input.includes('checked')).length, 1);
  }
  for (const art of ["consulta", "busqueda", "pedido", "rediseno"]) {
    await access(new URL(`media/industrial-${art}.webp`, out));
  }
});

test("la página industrial incluye actividad, testimonios y contacto sin precargar los videos", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const main = html.split("<main")[1].split("</main>")[0];
  assert.match(main, /Quiero más consultas comerciales/);
  assert.match(main, /Mostranos qué fabricás/);
  assert.match(main, /Hablemos de tu proyecto/);
  assert.match(main, /Simulación con datos ficticios/);
  assert.match(main, /id="proceso"/);
  for (const profile of ["Fabricante", "Distribuidor", "Empresa de ingeniería", "Servicios industriales"]) {
    assert.ok(main.includes(profile));
  }
  for (const client of ["cylsa", "mr"]) {
    const path = "media/testimonials/" + client + ".mp4";
    assert.ok(main.includes(path));
    await access(new URL(path, out));
  }
  assert.doesNotMatch(main, /<video/);
  assert.match(main, /<img[^>]*industrial-rodamiento.webp[^>]*loading="lazy"/);
});

test("la página industrial ofrece imágenes livianas para celulares", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const main = html.split("<main")[1].split("</main>")[0];
  for (const variant of ["800", "rodamiento-720", "catalog-280", "store-280", "service-280"]) {
    const path = "media/industrial-" + variant + ".webp";
    assert.ok(main.includes(path), path);
    const bytes = await readFile(new URL(path, out));
    assert.ok(bytes.length < 85000, path);
  }
  const projects = main.split('id="proyectos"')[1].split("</section>")[0];
  const thumbs = new Set([...projects.matchAll(/portfolio\/assets\/thumb-[\w-]+\.webp/g)].map(match => match[0]));
  assert.equal(thumbs.size, 5);
  for (const thumb of thumbs) await access(new URL(thumb, out));
});

test("las guías industriales enlazan el presupuesto y las piezas están disponibles", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const main = html.split("<main")[1].split("</main>")[0];
  const paths = [...main.matchAll(/href="[^"]*?(\/blog\/diseno-web-profesional\/[^/"]+\/)"/g)];
  assert.equal(new Set(paths.map(m => m[1])).size, 5);
  for (const [,path] of paths) {
    const article = await readFile(new URL(path.slice(1) + "index.html", out), "utf8");
    assert.match(article, /href="[^"]*\/diseno-web-industrial\/#cotizador"/);
  }
  for (const part of ["eje", "rodamiento"]) await access(new URL("media/" + part + ".webp", out));
  assert.match(main, /id="industrial-url"/);
  assert.match(main, /Quiero un diagnóstico gratuito/);
});

test("los casos industriales tienen rutas propias y vínculos de ida y vuelta",async()=>{
  const html=await readFile(new URL("diseno-web-industrial/index.html",out),"utf8");
  const sitemap=await readFile(new URL("sitemap.xml",out),"utf8");
  for (const slug of ["krk-latinoamericana","almat","redmix","cylsa","mr-ingenieria-estructural"]){
    const path="casos-de-exito/"+slug+"/";
    for (const source of [html,sitemap]) assert.ok(source.includes(path));
    const page=await readFile(new URL(path+"index.html",out),"utf8");
    assert.ok(page.includes('rel="canonical" href="https://ideamos.com.ar/'+path+'"'));
    const guide=page.match(/href="[^"]*?(\/blog\/diseno-web-profesional\/[^/"]+\/)"/)[1];
    const article=await readFile(new URL(guide.slice(1)+"index.html",out),"utf8");
    assert.ok(article.includes(path));
    assert.match(article,/Revisado el/);
  }
  for (const version of ["antes","despues"]) await access(new URL("media/redmix-"+version+".webp",out));
});

test("las seis especialidades industriales conectan consulta, proyecto y guía",async()=>{
  const xml=await readFile(new URL("sitemap.xml",out),"utf8");
  const landing=await readFile(new URL("diseno-web-industrial/index.html",out),"utf8");
  const titles=new Set();
  for(const slug of ["metalurgicas","constructoras","fabricantes-de-maquinaria","empresas-de-ingenieria","proveedores-industriales","logistica"]){
    const path="diseno-web-industrial/"+slug+"/";
    assert.ok(landing.includes(path) && xml.includes(path));
    const page=await readFile(new URL(path+"index.html",out),"utf8");
    assert.ok(page.includes('rel="canonical" href="https://ideamos.com.ar/'+path+'"'));
    assert.equal(page.match(/<h1[ >]/g)?.length,1);
    titles.add(page.match(/<title>(.*?)<\/title>/)[1]);
    assert.match(page,/Ejemplo de consulta/);
    assert.match(page,/\/diseno-web-industrial\/#cotizador/);
    assert.match(page,/https:\/\/wa.me\/5491168758285/);
    assert.match(page,/\/blog\/diseno-web-profesional\//);
    assert.match(page,/Ver proyecto/);
  }
  assert.equal(titles.size,6);
  for(const brand of ["almat","krk","cyl","redmix","mr"]) await access(new URL("media/industrial/"+brand+".webp",out));
});

test("el carrusel de marcas industriales permite pausar y enlaza los cinco casos", async () => {
  const html = await readFile(new URL("diseno-web-industrial/index.html", out), "utf8");
  const brands = html.split('aria-label="Clientes industriales"')[1].split("<nav")[0];
  assert.match(brands, /<button[^>]*aria-label="Pausar carrusel de logos"/);
  const links = [...brands.matchAll(/<a [^>]*href="[^"]*\/casos-de-exito\/([^/]+)\/"[^>]*tabindex="0"/gi)];
  assert.deepEqual(links.map(m => m[1]), ["krk-latinoamericana","almat","redmix","cylsa","mr-ingenieria-estructural"]);
  assert.equal((brands.match(/tabindex="-1"/gi) ?? []).length, 5);
});

test("cada sector publica su demostración, imagen, diagnóstico y marcas con pausa",async()=>{
  const xml=await readFile(new URL("sitemap.xml",out),"utf8");
  const paths=[...xml.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/diseno-web-industrial\/([^/]+)\/<\/loc>/g)];
  assert.equal(paths.length,6);
  for (const [,slug] of paths){
    const html=await readFile(new URL("diseno-web-industrial/"+slug+"/index.html",out),"utf8");
    for (const id of ["proceso","busqueda-ia","demo","caso","cotizador","diagnostico","asistente","revision","oportunidades","preguntas","criterio"]) assert.ok(html.includes('id="'+id+'"'));
    assert.match(html,/Pausar carrusel de logos/);
    assert.match(html,/Búsquedas en Google y con IA/);
    assert.ok((html.split('id="preguntas"')[1].split("</section>")[0].match(/<summary/g)||[]).length>=8);
    assert.match(html,/lastReviewed/);
    assert.equal(html.includes('id="comparador"'),slug==="constructoras");
    const guide=html.match(/Guía práctica · Incluye lista de control<\/span>\s*<a href="([^"]+)"/);
    assert.ok(guide,slug);
    const article=await readFile(new URL(guide[1].slice(1)+"index.html",out),"utf8");
    assert.ok(article.includes("/diseno-web-industrial/"+slug+"/"));
    assert.doesNotMatch(article,/Descargar guía y lista de control/);
    assert.ok(xml.includes(guide[1]));
    assert.match(html,/class="editorial-footer"/);
    const hero=html.match(/<img[^>]*src="[^"]*\/media\/sectores\/([^"]+\.webp)"[^>]*fetchPriority="high"/i);
    assert.ok(hero,slug);
    assert.ok((await stat(new URL("media/sectores/"+hero[1],out))).size<160000);
  }
});

test("cada web industrial incluye oportunidades, revisión y una referencia con nombre",async()=>{
  const xml=await readFile(new URL("sitemap.xml",out),"utf8");
  const pages=[...xml.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(diseno-web-industrial\/(?:[^/]+\/)?)<\/loc>/g)];
  assert.equal(pages.length,7);
  for(const [,path] of pages){
    const html=await readFile(new URL(path+"index.html",out),"utf8");
    assert.equal(html.match(/id="revision"/g)?.length,1,path);
    assert.equal(html.match(/name="problema"/g)?.length,5,path);
    assert.match(html,/Pablo Avila|Rodolfo Merino/);
    assert.match(html,/Diagnóstico en cinco preguntas/);
  }
});

test("las especialidades enlazan su servicio padre y cargan un detalle liviano propio",async()=>{
  const paths=["metalurgicas","constructoras","fabricantes-de-maquinaria","empresas-de-ingenieria","proveedores-industriales","logistica"];
  for(const slug of paths){
    const html=await readFile(new URL("diseno-web-industrial/"+slug+"/index.html",out),"utf8");
    const nodes=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(match=>JSON.parse(match[1])["@graph"]??[]);
    const trail=nodes.find(n=>n["@type"]==="BreadcrumbList").itemListElement;
    assert.deepEqual(trail.map(n=>n.item),["https://ideamos.com.ar/","https://ideamos.com.ar/diseno-web-industrial/","https://ideamos.com.ar/diseno-web-industrial/"+slug+"/"]);
    const service=nodes.find(n=>n["@id"]?.endsWith(slug+"/#service"));
    assert.equal(service.audience["@type"],"BusinessAudience");
    assert.ok(service.audience.audienceType);
    const detail="media/sectores/editorial/"+slug+".webp";
    assert.ok(html.includes(detail));
    assert.ok((await stat(new URL(detail,out))).size<90000);
  }
});

test("Las siete páginas industriales incluyen el proceso ilustrado y las preguntas por tema", async () => {
  const steps = ["charla", "propuesta", "prueba", "lanzamiento"];
  for (const step of steps) {
    assert.ok((await stat(new URL("media/industrial/" + step + ".webp", out))).size < 30000);
  }
  for (const slug of ["", "metalurgicas/", "logistica/", "constructoras/", "empresas-de-ingenieria/", "fabricantes-de-maquinaria/", "proveedores-industriales/"]) {
    const html = await readFile(new URL("diseno-web-industrial/" + slug + "index.html", out), "utf8");
    const list = html.split('id="antes-de-contratar"')[1]?.split("</details>")[0];
    assert.ok(list, slug);
    assert.equal(list.match(/type="checkbox"/g)?.length, 6, slug);
    assert.doesNotMatch(list, /download="preguntas-ideamos.txt"/);
    for (const step of steps) assert.ok(html.includes("industrial/" + step + ".webp"), slug + step);
    assert.match(html, /Filtrar preguntas/);
    for (const topic of [1, 2, 3]) assert.ok(html.includes('data-topic="' + topic + '"'), slug);
    assert.match(html, slug ? /Base para tu presupuesto/ : /Cotizá tu web/);
  }
});

test("Cada rubro muestra un ejemplo comercial propio y un testimonio verificable", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", out), "utf8");
  const pages = [...sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(diseno-web-industrial\/(?:[^/]+\/)?)<\/loc>/g)];
  const messages = new Set();
  for (const [,path] of pages) {
    const html = await readFile(new URL(path + "index.html", out), "utf8");
    const example = html.split('id="antes-despues"')[1].split("</small>")[0];
    assert.match(example, /Comparar consultas/);
    messages.add(example.match(/“([^”]+)”/)[1]);
    assert.match(html, /media\/industrial\/(mr|cylsa)-video.webp/);
    const mobile = html.match(/\/media\/[^" ]+-mobile\.avif/)[0];
    assert.ok((await stat(new URL(mobile.slice(1),out))).size < 55000);
  }
  assert.equal(messages.size, 7);
});

test("Cada testimonio industrial tiene una portada y un único acceso al video", async () => {
  const xml = await readFile(new URL("sitemap.xml",out),"utf8");
  for (const [,path] of xml.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(diseno-web-industrial\/(?:[^/]+\/)?)<\/loc>/g)) {
    const html = await readFile(new URL(path+"index.html",out),"utf8");
    const clients = [...html.matchAll(/<a[^>]*data-client="(mr|cylsa)"/g)].map(m=>m[1]);
    assert.equal(clients.length, path==="diseno-web-industrial/"?2:1);
    assert.equal(new Set(clients).size,clients.length);
    for (const client of clients) {
      assert.ok(html.includes("/industrial/"+client+"-video.webp"));
      assert.equal(html.split("<main")[1].split("</main>")[0].includes("/testimonials/"+client+"-avatar.webp"),false);
    }
    assert.doesNotMatch(html,/<video[^>]+testimonials\//);
  }
});

test("Las portadas industriales mantienen los enlaces accesibles y cargan los módulos locales una vez", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", out), "utf8");
  const paths = [...sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(diseno-web-industrial\/(?:[^/]+\/)?)<\/loc>/g)];
  assert.equal(paths.length, 7);
  for (const [, path] of paths) {
    const html = await readFile(new URL(path + "index.html", out), "utf8");
    assert.match(html, /<a[^>]+data-client="[^"]+"[^>]*>[\s\S]*?Ver testimonio<\/span>/);
    assert.doesNotMatch(html, /<a[^>]*aria-label=[^>]*data-client=|<a[^>]*data-client=[^>]*aria-label=/);
    const script = html.match(/<script data-industrial-start>([\s\S]*?)<\/script>/)?.[1];
    assert.ok(script, path);
    const urls = [...script.matchAll(/"([^"]*\/_next\/static\/chunks\/[^"]+\.js)"/g)].map(m => m[1]);
    assert.ok(urls.some(url => url.includes("/turbopack-")), path);
    assert.equal(new Set(urls).size, urls.length);
    for (const url of urls) {
      await access(new URL(url.slice(url.indexOf("_next/")), out));
      assert.ok(!html.includes('<script src="' + url + '"'));
    }
  }
});

test("Rediseño web vincula el comparador, las preguntas y los casos publicados", async () => {
  const html = await readFile(new URL("rediseno-web/index.html", out), "utf8");
  const main = html.split("<main")[1].split("</main>")[0];
  assert.equal((main.match(/<h1\b/g) ?? []).length, 1);
  assert.match(html, /"@type":"Service"/);
  assert.match(html, /data-industrial-start/);
  assert.match(main, /type="range"/);
  for(const id of ["calculadora","revision","web","precios","migracion","consulta-web"]) assert.ok(main.includes('id="'+id+'"'));
  for(const label of ["¿Qué querés renovar?","Revisar un archivo HTML sin Google","Abrir Google PageSpeed","¿Qué te gustaría ","¿Voy a perder visitas de Google?","¿Puedo seguir recibiendo pedidos?"]) assert.ok(main.includes(label));
  for(const label of ["Institucional","Tienda online","Catálogo de productos","Web de servicios"]) assert.ok(main.includes(label));
  assert.match(main,/Opciones avanzadas[\s\S]*Usar un informe de Lighthouse[\s\S]*Revisar un archivo HTML/);
  const order=["hero","orientacion","redmix","casos","precios","migracion","revision"].map(id=>main.indexOf('id="'+id+'"'));
  assert.ok(order.every((position,i)=>position>=0&&(!i||position>order[i-1])));
  assert.ok(main.includes("/diseno-web-autoadministrable/"));
  assert.ok((await readFile(new URL("media/rediseno/firma.png",out))).length);
  for(const project of ["almat","krk"]) for(const i of [0,1,2]) assert.ok((await readFile(new URL("media/rediseno/"+project+i+".webp",out))).length);
  assert.equal((main.match(/data-client="/g) ?? []).length,2);
  for(const version of ["antes","despues","almat-despues-640"]) assert.ok((await readFile(new URL("media/rediseno/"+version+".webp",out))).length);
  assert.match(main, /https:\/\/wa.me\//);
  for (const id of ["almat","krk-latinoamericana","redmix","cylsa","mr-ingenieria-estructural"]) assert.ok(main.includes("/casos-de-exito/"+id+"/"));
  const faq = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(v=>v["@type"]==="FAQPage");
  assert.equal(faq.mainEntity.length,6);
  for(const item of faq.mainEntity) assert.ok(main.includes(item.name) && main.includes(item.acceptedAnswer.text));
  assert.ok((await readFile(new URL("diseno-web-autoadministrable/index.html",out),"utf8")).includes('/rediseno-web/'));
});

test("los ocho servicios tienen recursos, ejemplos y preguntas visibles propias",async()=>{
  const unique = new Set();
  const portfolio=JSON.parse((await readFile(new URL("public/portfolio/projects.js",root),"utf8")).replace(/^window.PROJECTS = /,"").trim().replace(/;$/,""));
  const seen=new Set();
  const files=pagePaths.slice(10,18);
  const guides=await Promise.all(pagePaths.slice(1,5).map(([file])=>readFile(new URL(file,out),"utf8")));
  for(const [file,canonical] of files){
    const html=await readFile(new URL(file,out),"utf8");
    const main=html.split("<main")[1].split("</main>")[0];
    assert.equal((main.match(/<h1\b/g)??[]).length,1);
    assert.ok(guides.some(page=>page.includes(new URL(canonical).pathname)),file);
    assert.match(main,/https:\/\/wa.me\//);
    if(file.startsWith("agencia-google-ads/")){
      assert.doesNotMatch(main,/respuesta-inversion|Comparar costos/);
      assert.match(main,/href="#informe-campana">Ver cómo contamos las ventas/);
    }else{
      assert.match(main,/id="ejemplo"/);
      const example=main.split('id="ejemplo"')[1].split("</section>")[0];
      assert.equal((example.match(/aria-pressed=/g)??[]).length,3);
    }
    if(!file.startsWith("diseno-web-para-pymes/")){
      assert.match(main,/href="#prueba"/);
      assert.match(main,/id="prueba"/);
      assert.match(main,/id="propuesta"/);
      assert.match(main,/<output/);
    }
    const faq=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(a=>a["@type"]==="FAQPage");
    const pyme=file.startsWith("diseno-web-para-pymes/");
    assert.equal(faq.mainEntity.length,file.startsWith("agencia-posicionamiento-seo/")?11:file.startsWith("agencia-google-ads/")?10:6);
    if(pyme){
      assert.match(main,/href="#presupuesto"/);
      assert.match(main,/Ejemplo de mensaje que te llegaría/);
      const plans=main.split('id="presupuesto"')[1].split("</section>")[0];
      assert.equal((plans.match(/https:\/\/wa.me\//g)??[]).length,3);
      assert.match(plans,/href="\/precios\/"/);
    }
    for(const q of faq.mainEntity){
      const organic=file.startsWith("agencia-posicionamiento-seo/");
      if(organic||file.startsWith("agencia-google-ads/")){
        const block=main.split("<details").find(el=>el.split("</summary>")[0].includes(q.name));
        assert.ok(block,q.name);
        const pairs=[...block.split("</details>")[0].matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)];
        assert.equal(pairs.length,2);
        const lead=organic?block.split("</details>")[0].match(/<p>(.*?)<\/p>/)[1]+" ":"";
        assert.equal(lead+pairs.map(([,term,body])=>term.replace(/<[^>]*>/g,"")+". "+body).join(" "),q.acceptedAnswer.text);
      }else assert.ok(main.includes(q.name)&&main.includes(q.acceptedAnswer.text));
      unique.add(q.acceptedAnswer.text);
    }
    const imgs=[...main.matchAll(/<img[^>]* src="([^"]+)"/g)];
    if(file.startsWith("agencia-posicionamiento-seo/")){
      assert.doesNotMatch(main,/data-portfolio|portfolio\/assets|Proyectos relacionados|Ver portfolio|#proyectos/);
      assert.match(main,/href="#prueba">Calculadora/);
      for(const [,src] of imgs) await access(new URL(src.slice(1),out));
      continue;
    }
    if(file.startsWith("agencia-google-ads/")){
      assert.doesNotMatch(main,/data-portfolio|thumbLarge-|Testimonio de |Ver portfolio|href="#proyectos"/);
      assert.match(main,/Calculadora de inversión/);
      assert.doesNotMatch(main,/>Simulación|Simulador de búsquedas/);
      assert.match(main,/20\.000<\/strong>\s*<span>de publicidad por venta/);
      for(const [,src] of imgs) await access(new URL(src.slice(1),out));
      continue;
    }
    if(file.includes("para-medicos")){
      const [before,tail]=main.split('data-portfolio=""');
      const [gallery,...after]=tail.split("</section>");
      assert.doesNotMatch(before+after.join(""),/portfolio\/assets\//);
      assert.doesNotMatch(main,/vanesa\.webp|logo-original|logo-blanco/);
      for(const id of ["dra-vanesa-klimaszewski","psicoterapia-pyp"]){
        const card=gallery.split('data-work="'+id+'"')[1].split("</a>")[0];
        for(const prefix of ["thumb","thumbLarge"]){
          const path="portfolio/assets/"+prefix+"-"+id+".webp";
          assert.ok(card.includes("/"+path),path);
          await access(new URL(path,out));
        }
      }
      for(const key of ["recepcion","escucha","consulta"]){
        assert.ok(main.includes("/media/servicios/"+key+".webp"),key);
      }
    }
    const cards=[...main.split('data-portfolio=""')[1].split("</section>")[0].matchAll(/<img[^>]* src="([^"]+)"[^>]*>/g)].filter(([,url])=>url.includes("/portfolio/assets/thumbLarge-"));
    const store=file.startsWith("desarrollo-tiendas-woocommerce/");
    const portfolioImages=imgs.filter(([,url])=>url.includes("/portfolio/assets/thumbLarge-"));
    assert.equal(portfolioImages.length,pyme?7:store?5:/para-(inmobiliarias|medicos)/.test(file)?2:3,file);
    const featured=store?"raisa-joya-20261001":file.includes("para-inmobiliarias")?"ideamos-inmobiliarias-app":null;
    if(featured) assert.equal(portfolioImages.at(-1)[1],"/portfolio/assets/thumbLarge-"+featured+".webp",file);
    assert.equal(cards.length,pyme?6:store?4:2,file);
    for(const [,url] of cards){
      const project=portfolio.find(item=>url==="/portfolio/"+item.thumbLarge);
      assert.ok(project,url);
      assert.ok(!seen.has(project.id),project.name);
      seen.add(project.id);
      if(pyme)assert.equal(project.category,"corporativos");
      if(store)assert.ok(project.category==="tiendas"&&project.technologies.includes("WooCommerce"));
    }
    if(pyme){
      for(const id of ["orientador","recupero","busquedas"])assert.ok(main.includes('id="'+id+'"'));
      assert.equal((main.match(/<video/g)??[]).length,2);
    }
    for(const [,src] of imgs) await access(new URL(src.slice(1),out));
  }
  assert.equal(unique.size,57);
});

test("las siete demos ofrecen una propuesta, una comparación y evidencia accesible",async()=>{
  const hooks=new Set();
  for (const [file] of pagePaths.slice(11,18)){
    const html=await readFile(new URL(file,out),"utf8");
    const main=html.split("<main")[1].split("</main>")[0];
    const brief=main.split('id="propuesta"')[1].split("</section>")[0];
    const shop = file.startsWith("desarrollo-tiendas-woocommerce/");
    const ads=file.startsWith("agencia-google-ads/");
    const seo=file.startsWith("agencia-posicionamiento-seo/");
    assert.equal((brief.match(/<select/g)??[]).length,ads || seo ? 0 : shop ? 3 : 4,file);
    if (shop) {
      assert.equal((brief.match(/aria-pressed="false"/g)??[]).length,3);
      assert.match(brief,/Editar mi mensaje/);
      assert.match(brief,/Cotizar por WhatsApp/);
    } else assert.match(brief,seo?/Quiero mejorar mi posicionamiento por WhatsApp/:ads?/Quiero una propuesta por WhatsApp/:/Ver mensaje antes de abrir WhatsApp/);
    assert.match(main,ads?/Desde el segundo mes.*Calculadora de inversión/s:/Inversión y plazos/);
    if(file.includes("para-medicos")) assert.doesNotMatch(main,/carrusel de logos/);
    else if(seo) assert.match(main,/Auditoría puntual.*Plan mensual.*consultas estimadas.*Ventas/s);
    else if(!ads) assert.match(main,/carrusel de logos/);
    if(!/^(agencia-google-ads|agencia-posicionamiento-seo|automatizacion-de-procesos-con-ia)/.test(file))assert.match(main,/Testimonio de /);
    assert.match(brief,ads||seo?/Consultar por email/:/Prefiero consultar por email/);
    assert.match(main,/href="\/blog\//);
    assert.match(brief,/name="mensaje"/);
    for(const [,asset] of main.matchAll(/<video[^>]*?(?:poster|src)="([^"]+)"/g))await access(new URL(asset.slice(1),out));
    hooks.add(main.split('id="prueba"')[1].split("<h2>")[1].split("</h2>")[0]);
  }
  assert.equal(hooks.size,7);
});

test("diez casos con diseño en escritorio, celular y recorrido local", async () => {
  const sitemap = await readFile(new URL("sitemap.xml",out),"utf8");
  const directory = await readFile(new URL("casos-de-exito/index.html",out),"utf8");
  const cases = [...sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(casos-de-exito\/[^/]+\/)<\/loc>/g)];
  assert.equal(cases.length,10);
  for (const [,path] of cases) {
    assert.ok(directory.includes("/"+path));
    const html=await readFile(new URL(path+"index.html",out),"utf8");
    assert.match(html,/Siguiente proyecto/);
    const assets=[...html.matchAll(/src="\/(portfolio\/assets\/mobile-[^"]+\.webp|media\/recorridos\/[^"]+\.mp4)"/g)];
    assert.equal(assets.length,2,path);
    for(const [,file] of assets) await access(new URL(file,out));
  }
});

test("las 18 guías prácticas mantienen sus fichas en pantalla y cuatro incluyen simuladores",async()=>{
  const sitemap=await readFile(new URL("sitemap.xml",out),"utf8");
  let guides=0, tools=0;
  for(const [,path] of sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(blog\/[^/]+\/[^/]+\/)<\/loc>/g)){
    const html=await readFile(new URL(path+"index.html",out),"utf8");
    if(!html.includes('class="work-note"'))continue;
    guides++;
    assert.ok(!html.includes('Descargar guía y lista de control'));
    if(html.includes("Probá con tus números"))tools++;
  }
  assert.equal(guides,18);
  assert.equal(tools,4);
});

test("los servicios, casos y guías tienen títulos únicos y destinos de navegación válidos",async()=>{
 const sitemap=await readFile(new URL("sitemap.xml",out),"utf8");
 const names=new Set(),descriptions=new Set();
 for(const [,path] of sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/([^<]+)<\/loc>/g)){
   if(!/^(?:diseno-web-para-|diseno-web-industrial|rediseno-web|agencia-|automatizacion-|desarrollo-|casos-de-exito\/.|blog\/.+\/.+)/.test(path))continue;
   const html=await readFile(new URL(path+"index.html",out),"utf8");
   const name=html.match(/<title>(.*?)<\/title>/)?.[1];
   const description=html.match(/<meta name="description" content="(.*?)"/)?.[1];
   assert.ok(name&&!names.has(name),path);
   assert.ok(description&&!descriptions.has(description),path);
   names.add(name);descriptions.add(description);
   for(const [,id] of html.matchAll(/<a [^>]*href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'),path+"#"+id);
 }
});

test("seis herramientas enlazables y guía comercial en las páginas de servicio",async()=>{
  const tools=await readFile(new URL("herramientas/index.html",out),"utf8");
  for(const fragment of ["brief","auditoria","ads","tiendas","tiempo","visibilidad"])
    assert.ok(tools.includes('href="#'+fragment+'"'),fragment);
  for(const path of ["diseno-web-industrial","diseno-web-para-pymes","agencia-google-ads","rediseno-web","desarrollo-tiendas-woocommerce"]){
    const html=await readFile(new URL(path+"/index.html",out),"utf8");
    if(path==="agencia-google-ads"){
      assert.doesNotMatch(html,/Antes de firmar|Probar otros escenarios de inversión/);
      assert.match(html,/Condiciones de la campaña[^]*?Desde el segundo mes[^]*?Calculadora de inversión/);
      continue;
    }
    assert.match(html,/Guía de contratación/);
    assert.match(html,/href="\/herramientas\/#/);
    if(path==="diseno-web-industrial"||path==="desarrollo-tiendas-woocommerce")assert.match(html,/Despiece 3D|Girar 360°/);
  }
});

test("el sitio evita la numeración editorial con ceros iniciales", async () => {
  const xml = await readFile(new URL("sitemap.xml", out), "utf8");
  for (const [, url] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname.slice(1);
    const html = await readFile(new URL(path + "index.html", out), "utf8");
    const page = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!-- -->/gi, "");
    assert.equal(/>\s*(?:PLAN )?0[1-9](?:\s*<|\s+[·—/])/.test(page), false, path || "home");
  }
});

test("simulaciones, fichas y recorridos comerciales en las páginas de Ideamos",async()=>{
 const sitemap=await readFile(new URL("sitemap.xml",out),"utf8");
 let demos=0,views=0,guides=0;
 for(const [,path] of sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/([^<]+)<\/loc>/g)){
  const html=await readFile(new URL(path+"index.html",out),"utf8");
  assert.doesNotMatch(html, /<a[^>]+\bdownload\b|Guardar (?:como )?PDF|Descargar (?:informe|planilla|guía|mi lista|mi brief)/i,path);
  if(html.includes('data-focus="')){
   demos++;
   assert.ok(html.includes('id="simulacion"'),path);
  }
  if(html.includes('data-case="')){
   views++;
   assert.ok(html.includes("Explorá la portada")&&html.includes('data-reading="'),path);
  }
  if(html.includes('class="work-note"')){
   guides++;
   assert.ok(!html.includes("Contanos qué necesitás y qué tenés preparado."),path);
  }
 }
 assert.deepEqual([demos,views,guides],[15,10,18]);
});

test("fichas de trabajo, ejemplos rotulados y recorridos de contratación",async()=>{
  const sitemap=await readFile(new URL("sitemap.xml",out),"utf8");
  const pages=[...sitemap.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/([^<]+)<\/loc>/g)];
  const sheets=new Set();
  for (const [,path] of pages){
    const html=(await readFile(new URL(path+"index.html",out),"utf8")).replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!-- -->/gi,"");
    if(html.includes('class="work-note"')){
      assert.ok(!html.includes("Descargar como texto editable"),path);
      assert.ok(html.includes("Completar mi ficha"),path);
      sheets.add(path);
    }
    if(html.includes('data-case="'))assert.ok(html.includes("Elegí una situación"),path);
    if(path==="agencia-google-ads/"||path==="agencia-posicionamiento-seo/")assert.match(html,/Ejemplo con datos ficticios/);
    else if(path.startsWith("agencia-"))assert.match(html,/Simulación con datos ficticios/);
    if(path==="rediseno-web/")assert.match(html,/¿Qué web te gustaría renovar/);
    if(path==="posicionamiento-web/")assert.ok(html.includes('id="google-maps"')&&html.includes('/agencia-posicionamiento-seo/'));
  }
  assert.equal(sheets.size,18);
});

test("el estudio aparece solo en las páginas nuevas y sus imágenes están disponibles", async()=>{
  const projects=JSON.parse(await readFile(new URL("components/studio/projects.json",root),"utf8"));
  const sitemap=await readFile(new URL("sitemap.xml",out),"utf8");
  const topics=new Set();
  for(const [,url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)){
    const path=new URL(url).pathname.slice(1);
    const html=await readFile(new URL(path+"index.html",out),"utf8");
    const topic=html.match(/ data-studio="([^"]+)"/)?.[1];
    if(!topic)continue;
    assert.match(html, /<progress aria-label="Avance de tu consulta" value="1"/,path);
    assert.ok(path && !topics.has(topic),path);
    topics.add(topic);
    if(path.startsWith("blog/")) assert.equal((html.match(/data-practice=""/g)??[]).length,1,path);
    assert.equal((html.match(/id="propuesta-inicial"/g)??[]).length,1,path);
    assert.match(html,topic==="ads"?/Pedir presupuesto/:/Armar mi presupuesto/);
  }
  assert.equal(topics.has("seo"),false,"SEO usa el contacto integrado");
  assert.equal(topics.size,44);
  for(const [,id] of Object.values(projects)){
    for(const size of ["thumb","thumbLarge"])await access(new URL("portfolio/assets/"+size+"-"+id+".webp",out));
  }
});

test("Ideamos Lab usa datos en lugar de objetos decorativos y cada recurso tiene un destino", async()=>{
 const tools=await readFile(new URL("herramientas/index.html",out),"utf8")
 const panel=tools.split("data-tool-panel")[1].split("</section>")[0]
 assert.ok(panel.includes("<svg"))
 assert.doesNotMatch(panel, /servicios\/sistemas.webp|industrial-consulta.webp/)
 for(const name of ["pauta","sistema","costo-woo","automatizar","busqueda-ia","precio-web-industrial"]){
 const artwork=await readFile(new URL("media/blog/"+name+".svg",out),"utf8")
 assert.match(artwork,/viewBox="0 0 600 430"/)
 assert.doesNotMatch(artwork,/<script|<foreignObject/)
 }
 const sector=await readFile(new URL("diseno-web-industrial/logistica/index.html",out),"utf8")
 assert.match(sector,/Web para transporte y logística/)
 assert.match(sector,/Calcular por peso y volumen/)
 const casePage=await readFile(new URL("casos-de-exito/redmix/index.html",out),"utf8")
 assert.match(casePage,/La decisión comercial/)
 assert.doesNotMatch(casePage,/>#e4432d</)
})

test("Los casos con testimonios tienen subtítulos en castellano y tiempos consecutivos",async()=>{
  for(const [path,client] of [["cylsa","cylsa"],["mr-ingenieria-estructural","mr"]]){
    const html=await readFile(new URL("casos-de-exito/"+path+"/index.html",out),"utf8");
    assert.ok(html.includes("/media/testimonials/"+client+".vtt"));
    const vtt=await readFile(new URL("media/testimonials/"+client+".vtt",out),"utf8");
    assert.match(vtt,/^WEBVTT/);
    let end="00:00:00.000";
    const cues=[...vtt.matchAll(/^(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})/gm)];
    assert.ok(cues.length>=10);
    for(const [,a,b] of cues){assert.ok(a>=end && b>a);end=b;}
  }
});

test("Las guías de presupuesto abren con fotografías y Tokko enlaza la demo inmobiliaria", async()=>{
  const map=await readFile(new URL("sitemap.xml",out),"utf8");
  let n=0;
  for(const [,path] of map.matchAll(/<loc>https:\/\/ideamos\.com\.ar\/(blog\/[^/]+\/[^/]+\/)<\/loc>/g)){
    const html=await readFile(new URL(path+"index.html",out),"utf8");
    if(!html.includes('data-practice=""'))continue;
    n++;
    assert.doesNotMatch(html, /class="blog-cover art-print"/);
    if(path.includes("tokko"))assert.ok(html.includes("/diseno-web-para-inmobiliarias/#prueba"));
  }
  assert.equal(n,18);
});

test("ALMAT conserva su ficha y sus vistas sin un antes simulado",async()=>{
 const almat=await readFile(new URL("casos-de-exito/almat/index.html",out),"utf8");
 const redesign=await readFile(new URL("rediseno-web/index.html",out),"utf8");
 assert.match(almat,/thumbLarge-almat.webp/);
 assert.match(almat,/mobile-almat.webp/);
 assert.doesNotMatch(almat+redesign,/almat-antes|caso=almat|Comparar las portadas de ALMAT|Primer boceto/);
 assert.match(redesign,/Comparar las portadas de Redmix/);
});

test("Rediseño reserva las capturas de escritorio para el comparador",async()=>{
  const html=await readFile(new URL("rediseno-web/index.html",out),"utf8");
  const main=html.split("<main")[1].split("</main>")[0];
  assert.match(main,/href="#orientacion"[^>]*aria-label="Renovar mi web/);
  for(const key of ["tecla-base","tecla-cap"]){
    await access(new URL("media/rediseno/"+key+".webp",out));
  }
  const outside=main.replace(/<section id="redmix"[\s\S]*?<\/section>/,"");
  assert.doesNotMatch(outside,/media\/(?:redmix-|rediseno\/(?:almat|krk|antes|despues)|edicion\/editor\.webp)/);
  assert.doesNotMatch(outside,/portfolio\/assets\/thumbLarge-/);
});

test("las herramientas internas no ofrecen exportar archivos", async () => {
  for (const file of ["directorio-interno/index.html", "directorio-interno/directorio.js", "seguimiento-comercial.html"]) {
    const source = await readFile(new URL(file, out), "utf8");
    assert.doesNotMatch(source, /\bdownload\b|createObjectURL|Descargar CSV|id="export"/i, file);
  }
});
