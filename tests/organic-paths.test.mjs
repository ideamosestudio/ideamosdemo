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
  for(const [route,slugs] of [["tiendas-online/",["raisa-joyas","el-pampa-hogar"]],["diseno-web-autoadministrable/",["redmix","almat"]]]){
    const section=(await page(route)).split('id="ejemplos"')[1].split("</section>")[0];
    for(const slug of slugs) {
      const path="/casos-de-exito/"+slug+"/";
      assert.ok(urls.includes(path)&&section.includes('href="'+path+'"'));
    }
  }
});
test("los accesos anteriores resuelven sin JavaScript y quedan fuera del sitemap",async()=>{
  const xml=await readFile(new URL("../out/sitemap.xml",import.meta.url),"utf8");
  for(const [old,target] of [["home/",""],["portfoliotest/","portfolio/"]]){
    const html=await page(old);
    assert.ok(html.includes('content="0; url=../'+target+'"'));
    assert.ok(html.includes('rel="canonical" href="https://ideamos.com.ar/'+target+'"'));
    assert.ok(!xml.includes("https://ideamos.com.ar/"+old+"</loc>"));
    await page(target);
  }
});
