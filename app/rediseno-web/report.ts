import { PDFDocument, PDFName, PDFString, StandardFonts, rgb } from "pdf-lib";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";

import type {profiles} from "./profiles";
export async function download(profile:typeof profiles[number],answers:number[]){
 const {items}=profile;
 const pdf=await PDFDocument.create();
 pdf.setTitle("Tu plan de revisión web | Ideamos");
 pdf.setAuthor("Ideamos");
 const cover=pdf.addPage([595,842]);
 const page=pdf.addPage([595,842]);
 const regular=await pdf.embedFont(StandardFonts.Helvetica);
 const bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 const orange=rgb(1,.41,.1), dark=rgb(.07,.07,.08), paper=rgb(.98,.97,.95);
 function label(text:string,x:number,y:number,size:number,heading=false,color=dark){
   page.drawText(text,{x,y,size,font:heading?bold:regular,maxWidth:490,lineHeight:14,color});
 }
 const rows=items.map(([name,,tip,keep],i)=>({name,tip:answers[i]?tip:keep,answer:answers[i]}))
  .sort((a,b)=>(a.answer||3)-(b.answer||3));
 cover.drawRectangle({x:0,y:0,width:595,height:842,color:dark});
 function line(text:string,y:number,size:number,color=paper,font=bold){
  cover.drawText(text,{x:42,y,size,font,color,maxWidth:510,lineHeight:size*1.28});
 }
 try{
   const logo=await pdf.embedPng(await (await fetch((process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/rediseno/firma.png")).arrayBuffer());
   cover.drawImage(logo,{x:42,y:764,width:130,height:32});
 }catch{line("Ideamos",770,24)}
 line("AUTOEVALUACIÓN COMERCIAL     /     "+new Date().toLocaleDateString("es-AR"),704,11,orange);
 line("Tu plan de revisión",627,49);
 line(profile.name,571,36,orange);
 line(profile.goal,515,17,paper,regular);
 const bands=[1,2,0].map((answer,i)=>({text:["Mejorar","Comprobar","Conservar"][i],count:answers.filter(n=>n===answer).length,color:[orange,rgb(.98,.76,.51),paper][i]}));
 bands.forEach(({text,count,color},i)=>{
   const y=398-i*51;
   line(text,y,14);
   for(let k=0;k<5;k++)cover.drawRectangle({x:184+k*60,y:y-1,width:54,height:13,color:k<count?color:rgb(.24,.24,.26)});
   cover.drawText(count+" / 5",{x:506,y,size:14,font:bold,color});
 });
 line("PRIMER PASO",218,11,orange);
 line(rows[0].answer?rows[0].name:"Validá el recorrido con un cliente",183,23);
 line(rows[0].answer?rows[0].tip:"Pedile a una persona que haga una consulta o una compra de prueba. Observá dónde duda antes de cambiar lo que ya funciona.",151,14,paper,regular);
 line("Basado en tus respuestas. En la página siguiente tenés las cinco acciones.",47,11,paper,regular);
 page.drawRectangle({x:0,y:0,width:595,height:842,color:paper});
 page.drawRectangle({x:0,y:687,width:595,height:155,color:dark});
 label("Ideamos",36,799,21,true,paper);
 label(new Date().toLocaleDateString("es-AR"),485,800,10,false,paper);
 label("Tus cinco acciones",36,746,36,true,orange);
 label(profile.name+"   /   En orden de prioridad",37,714,12,false,paper);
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
 const link="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Completé la autoevaluación de "+profile.name+" y quiero pedir un presupuesto."+(areas?" Me interesa revisar "+areas+".":""));
 const links=[{rect:[36,42,293,88],url:link},{rect:[365,42,560,88],url:"https://ideamos.com.ar/rediseno-web/"}];
 page.node.set(PDFName.of("Annots"),pdf.context.obj(links.map(({rect,url})=>pdf.context.register(pdf.context.obj({
  Type:"Annot",Subtype:"Link",Rect:rect,Border:[0,0,0],A:{S:"URI",URI:PDFString.of(url)}
 })))));
 const file=URL.createObjectURL(new Blob([new Uint8Array(await pdf.save())],{type:"application/pdf"}));
 const a=document.createElement("a");a.href=file;a.download="Ideamos-plan-web.pdf";document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(file),60000);
}
