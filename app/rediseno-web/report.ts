import { PDFDocument, PDFName, PDFString, StandardFonts, rgb } from "pdf-lib";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";

type Item=readonly [string,string,string];
export async function download(items:readonly Item[],answers:number[]){
 const pdf=await PDFDocument.create();
 pdf.setTitle("Tu plan de revisión web | Ideamos");
 pdf.setAuthor("Ideamos");
 const page=pdf.addPage([595,842]);
 const regular=await pdf.embedFont(StandardFonts.Helvetica);
 const bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 const orange=rgb(1,.41,.1), dark=rgb(.07,.07,.08), paper=rgb(.98,.97,.95);
 function label(text:string,x:number,y:number,size:number,heading=false,color=dark){
   page.drawText(text,{x,y,size,font:heading?bold:regular,maxWidth:490,lineHeight:14,color});
 }
 const keep=[
 "Usá la misma propuesta en los anuncios y en la página a la que llegan tus clientes.",
 "Repetí una consulta de prueba cada vez que cambies el formulario o el teléfono.",
 "Sumá un caso reciente que represente el tipo de pedido que querés recibir.",
 "Volvé a probar el recorrido en otro tamaño de pantalla antes de publicar cambios.",
 "Revisá en Search Console qué preguntas acercan clientes a la página de cada servicio."
 ];
 const rows=items.map(([name,,tip],i)=>({name,tip:answers[i]?tip:keep[i],answer:answers[i]}))
  .sort((a,b)=>(a.answer||3)-(b.answer||3));
 page.drawRectangle({x:0,y:0,width:595,height:842,color:paper});
 page.drawRectangle({x:0,y:687,width:595,height:155,color:dark});
 label("Ideamos",36,799,21,true,paper);
 label(new Date().toLocaleDateString("es-AR"),485,800,10,false,paper);
 label("Tu plan de revisión web",36,746,36,true,orange);
 label("Autoevaluación comercial   /   5 puntos según tus respuestas",37,714,12,false,paper);
 rows.forEach(({name,tip,answer},i)=>{
   const y=647-i*100;
   label("0"+(i+1),36,y,12,true,rgb(.66,.22,.02));
   label(name,68,y,17,true);
   label(["CONSERVAR","MEJORAR","COMPROBAR"][answer],463,y,10,true);
   label(tip,68,y-21,11);
   page.drawLine({start:{x:36,y:y-70},end:{x:559,y:y-70},thickness:.6,color:rgb(.8,.8,.8)});
 });
 label("Próximo paso",36,139,16,true);
 label("Probá el primer punto con un pedido real. Si querés una segunda mirada, mandanos tu web.",36,116,11);
 page.drawRectangle({x:36,y:42,width:257,height:46,color:orange});
 label("Pedir presupuesto por WhatsApp",53,60,12,true);
 label("ideamos.com.ar/rediseno-web/",374,60,12,true);
 const areas=rows.filter(r=>r.answer).map(r=>r.name).join(", ");
 const link="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Completé la autoevaluación y quiero pedir un presupuesto."+(areas?" Me interesa revisar "+areas+".":""));
 const links=[{rect:[36,42,293,88],url:link},{rect:[365,42,560,88],url:"https://ideamos.com.ar/rediseno-web/"}];
 page.node.set(PDFName.of("Annots"),pdf.context.obj(links.map(({rect,url})=>pdf.context.register(pdf.context.obj({
  Type:"Annot",Subtype:"Link",Rect:rect,Border:[0,0,0],A:{S:"URI",URI:PDFString.of(url)}
 })))));
 const file=URL.createObjectURL(new Blob([new Uint8Array(await pdf.save())],{type:"application/pdf"}));
 const a=document.createElement("a");a.href=file;a.download="Ideamos-plan-web.pdf";document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(file),60000);
}
