"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export default function FloatingWhatsApp() {
  const link = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const [overlay,setOverlay]=useState<HTMLDialogElement|null>(null);
  const [context,setContext]=useState(WHATSAPP_URL);
  const [atFooter,hide]=useState(false);
  useEffect(() => {
    const footer=document.querySelector(".editorial-footer");
    const observer=footer&&window.IntersectionObserver?new IntersectionObserver(([entry])=>hide(entry.isIntersecting)):null;
    if(footer)observer?.observe(footer);
    // A modal makes the rest of the document inert. Keep one operable link in the top layer.
    const update=()=>{
      const modals=document.querySelectorAll<HTMLDialogElement>("dialog:modal");
      setContext(link.current?.href??WHATSAPP_URL);
      setOverlay(modals[modals.length-1]??null);
    };
    const dialogs=new MutationObserver(changes=>{
      if(changes.some(c=>c.target instanceof HTMLDialogElement||[...c.removedNodes].some(n=>n instanceof Element&&n.matches("dialog"))))update();
    });
    dialogs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["open"]});
    const frame=requestAnimationFrame(()=>{if(!footer)hide(false);update()});
    return ()=>{cancelAnimationFrame(frame);observer?.disconnect();dialogs.disconnect()};
  }, [pathname]);
  const modalLink=useRef<HTMLAnchorElement>(null);
  useEffect(()=>{
    const a=modalLink.current;
    if(a?.showPopover&&!a.matches(":popover-open"))a.showPopover();
  },[overlay,atFooter]);
  const icon=(
    <img src={asset("/icons/whatsapp-floating.svg")} alt="" width="682" height="683" decoding="async"/>
  );
  return (<>
    <a hidden={atFooter||!!overlay}
      ref={link}
      className="floating-whatsapp"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar a Ideamos por WhatsApp"
    >
      <span className="floating-whatsapp__label" aria-hidden="true">
        ¿Hablamos?
      </span>
      {icon}
    </a>
    {overlay&&!atFooter&&createPortal(
      <a ref={modalLink} style={{position:"fixed",inset:"auto max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) auto",margin:0,padding:0,overflow:"visible",width:48,height:48,minWidth:0,minHeight:0,borderRadius:"50%",background:`#25d366 url(${asset("/icons/whatsapp-floating.svg")}) center/25px 25px no-repeat`,border:"2px solid white"}} className="floating-whatsapp" popover="manual" href={context}
        target="_blank" rel="noreferrer" aria-label="Contactar a Ideamos por WhatsApp"/>,overlay)}
    </>
  );
}
