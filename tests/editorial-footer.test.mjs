import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const out = new URL("../out/", import.meta.url);

async function* sitePages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const url = new URL(entry.name + (entry.isDirectory() ? "/" : ""), directory);
    if (entry.isDirectory()) yield* sitePages(url);
    else if (entry.name.endsWith(".html")) {
      const html = await readFile(url, "utf8");
      if (html.includes('<body id="site-root"')) yield { url, html };
    }
  }
}

test("Contacto conserva el menú y pasa directamente al formulario integrado", async () => {
  const html = await readFile(new URL("contacto/index.html", out), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.match(main, /<nav [^>]*aria-label="Navegación principal"/);
  assert.match(main, /aria-controls="mobile-menu/);
  assert.match(main, /<\/header>\s*<footer class="editorial-footer">/);
  assert.equal(main.match(/<form\b/g)?.length, 1);
});

test("todas las páginas del sitio usan el formulario y footer integrado", async () => {
  let pages = 0;
  for await (const { url, html } of sitePages(out)) {
    pages++;
    const footers = [...html.matchAll(/<footer class="editorial-footer">([\s\S]*?)<\/footer>/g)];
    assert.equal(footers.length, 1, url.pathname);
    const footer = footers[0][1];
    const preview = url.pathname.endsWith("/footer-test/index.html");
    assert.match(footer, /id="contacto"/);
    assert.match(footer, /Hagamos algo <span>que se destaque<\/span>/);
    assert.match(footer, /class="dark-grid-background"/);
    assert.match(footer, /class="ef-title"/);
    assert.match(footer, /<form\b/);
    assert.equal((footer.match(/<form\b/g) ?? []).length, 1);
    for (const field of ["nombre", "empresa", "email", "telefono", "mensaje"]) {
      assert.match(footer, new RegExp('name="' + field + '"'));
    }
    const phoneInput = footer.match(/<input\b[^>]*name="telefono"[^>]*>/)?.[0];
    const phonePattern = phoneInput?.match(/pattern="([^"]+)"/)?.[1];
    assert.ok(phonePattern, url.pathname);
    const phoneValidator = new RegExp(`^(?:${phonePattern})$`, "v");
    assert.ok(phoneValidator.test("+54 9 (11) 6875-8285"));
    assert.ok(!phoneValidator.test("telefono"));
    assert.equal((footer.match(/<svg\b/g) ?? []).length, 3);
    assert.match(footer, /href="mailto:hola@ideamos\.com\.ar"/);
    assert.match(footer, /href="tel:\+5491168758285"/);
    assert.match(footer, /Buenos Aires, Argentina/);
    assert.match(footer, /href="https:\/\/wa\.me\//);
    assert.match(footer, /aria-label="Chateá con un experto por WhatsApp"/);
    assert.doesNotMatch(footer, /ef-signature|ideamos-wordmark-outline\.svg/);
    assert.match(footer, /class="ef-bottom"/);
    assert.match(footer, /class="ef-brand"/);
    assert.match(footer, /class="footer-blog-link"/);
    assert.match(footer, /Diseño web y tiendas online para impulsar tu negocio\./);
    assert.doesNotMatch(html, /<section class="contact-form(?:\s|")/, url.pathname);
    if (preview) assert.match(html, /name="robots" content="noindex/);
    assert.match(footer, /action="https:\/\/mailer\.ideamos\.com\.ar\/send\.php"/);
    assert.match(footer, /name="_gotcha"/);
    assert.match(footer, /class="contact-recaptcha-notice"/);
    assert.match(footer, /class="contact-form-status is-idle"/);
    assert.doesNotMatch(footer, /Formulario de prueba/);
  }
  assert.ok(pages >= 72, "También se verifican las páginas ocultas y las rutas dinámicas");
});

test("el footer conserva la trama original atenuada y los botones aprobados", async () => {
  const css = await readFile(new URL("../app/editorial-footer.css", import.meta.url), "utf8");
  assert.match(css, /radial-gradient\(ellipse at 3% 2%, #ff650012, transparent 37%\)/);
  assert.match(css, /\.editorial-footer > \.dark-grid-background \{ opacity: \.65; \}/);
  assert.match(css, /ef-contact-details svg \{[^}]*stroke: #ff6509/);
  assert.match(css, /ef-title \{[^}]*clamp\(38px, 3\.65vw, 54px\)/);
  assert.match(css, /@media \(max-width: 850px\)/);
  const cta = await readFile(new URL("../app/site-cta.css", import.meta.url), "utf8");
  assert.match(cta, /font: 600 11px\/1\.2 "Poppins CTA"/);
  assert.match(cta, /padding: 0 32px !important/);
  const floating = await readFile(new URL("../app/floating-whatsapp.css", import.meta.url), "utf8");
  assert.match(floating, /\.floating-whatsapp\[hidden\]\{display:none!important\}/);
});
