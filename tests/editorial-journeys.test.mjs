import test from "node:test";
import assert from "node:assert/strict";
import {readFile,access} from "node:fs/promises";
const page=route=>readFile(new URL("../out/"+route+"/index.html",import.meta.url),"utf8");
test("El directorio ofrece diez proyectos con imágenes disponibles",async()=>{
 const html=await page("casos-de-exito");
 const section=html.split('id="proyectos"')[1].split("</section>")[0];
 assert.match(section,/Filtrar proyectos/);
 const images=[...section.matchAll(/src="([^"]+thumbLarge-[^"]+.webp)"/g)];
 assert.equal(images.length,10);
 for(const [,url] of images)await access(new URL("../out/"+url.slice(url.indexOf("portfolio/")),import.meta.url));
});
test("El simulador de pauta tiene una sola consulta con sus resultados",async()=>{
 const html=await page("agencia-google-ads");
 const lab=html.split('id="prueba"')[1].split("</section>")[0];
 assert.equal((lab.match(/wa.me\//g)||[]).length,1);
 assert.match(decodeURIComponent(lab.match(/href="(https:\/\/wa.me[^"]+)"/)[1]),/Ventas estimadas/);
 assert.match(lab,/Ajustar costos y cierre/);
});
