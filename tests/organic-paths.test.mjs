import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const page = route => readFile(new URL("../out/"+route+"index.html",import.meta.url),"utf8");
test("cada ejemplo comercial lleva a un caso del directorio visible y estructurado", async () => {
  const directory=await page("casos-de-exito/");
  const graph=[...directory.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1])["@graph"]??[]);
  const list=graph.find(item=>item["@type"]==="CollectionPage").mainEntity;
  assert.equal(list.numberOfItems,10);
  const urls=list.itemListElement.map(item=>new URL(item.url).pathname);
  assert.equal(new Set(urls).size,10);
  for(const path of urls) assert.ok(directory.includes('href="'+path+'"'));
  {
    const route = "blog/tiendas-online/que-necesitas-para-lanzar-tienda-online/";
    const slugs = ["raisa-joyas","el-pampa-hogar"];
    const section = await page(route);
    assert.ok(section.includes('href="/tiendas-online/#portfolio"'));
    for(const slug of slugs) {
      const path="/casos-de-exito/"+slug+"/";
      assert.ok(urls.includes(path)&&section.includes('href="'+path+'"'));
    }
  }
});

test("los módulos de casos presentan eyebrow, título y bajada antes de sus proyectos y CTA", async () => {
  const route = "tiendas-online/";
  const section = (await page(route)).split('id="ejemplos"')[1].split("</section>")[0];
  const heading = section.match(/<header class="section-heading pdw-heading">([\s\S]*?)<\/header>/)?.[1];
  assert.ok(heading, route);
  assert.match(heading, /<p>TRABAJOS REALIZADOS<\/p><h2 id="portfolio-title">Proyectos que hablan por nosotros<\/h2><span><b>Resultados reales<\/b>/);
  assert.doesNotMatch(heading, /<a\b/);

  assert.doesNotMatch(section, /<details\b|Compará cómo se compra|Ver todos los casos de éxito/);
  assert.match(section, /Ver portfolio completo/);
  assert.match(section, /Solicitá asesoramiento/);

  const design = await page("diseno-web-autoadministrable/");
  const benefits = design.split('id="tiendas"')[1].split("</section>")[0];
  assert.match(benefits, /DISEÑO WEB A MEDIDA/);
  assert.match(benefits, /¿Qué puede hacer una web/);
  assert.equal((benefits.match(/<article /g) ?? []).length, 8);
  assert.ok(benefits.indexOf('class="ecommerce-actions"') > benefits.lastIndexOf("</article>"));
});
test("los accesos anteriores resuelven sin JavaScript y quedan fuera del sitemap",async()=>{
  const xml=await readFile(new URL("../out/sitemap.xml",import.meta.url),"utf8");
  for(const [old,target] of [["home/",""],["portfoliotest/","portfolio/"],["seotest/","posicionamiento-web/"]]){
    const html=await page(old);
    assert.ok(html.includes('content="0; url=../'+target+'"'));
    assert.ok(html.includes('rel="canonical" href="https://ideamos.com.ar/'+target+'"'));
    assert.ok(!xml.includes("https://ideamos.com.ar/"+old+"</loc>"));
    await page(target);
  }
});
