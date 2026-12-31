"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // These pages also use native wheel scrolling on desktop.
    if (document.querySelector('main[data-native-scroll="always"]')) return;

    const redesign = Boolean(document.querySelector('main[data-landing="rediseno"],main[data-service="pymes"]'));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(any-pointer: fine)");
    let lenis: Lenis | undefined;
    let generation = 0;

    const configure = async () => {
      const currentGeneration = ++generation;
      if (redesign) lenis?.stop();
      lenis?.destroy();
      lenis = undefined;
      if (motion.matches || (!redesign && !pointer.matches)) return;

      const { default: LenisConstructor } = await import("lenis");
      if (currentGeneration !== generation) return;
      lenis = new LenisConstructor({
        autoRaf: true,
        smoothWheel: true,
        wheelMultiplier: 0.31,
        lerp: 0.045,
        // Galleries may consume the wheel to change slides before it reaches Lenis.
        virtualScroll: ({ event }) => !event.defaultPrevented,
        syncTouch: redesign,
        syncTouchLerp: 0.07,
        anchors: !redesign,
        allowNestedScroll: true,
        autoToggle: !redesign,
        prevent: node => node.tagName === "DIALOG",
        stopInertiaOnNavigate: true,
      });
    };

    // Avoid a second browser jump when following a local link during inertia.
    const followAnchor = (event: MouseEvent) => {
      if (!lenis || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || !link.hash || link.target || link.closest("dialog")) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      lenis.resize();
      lenis.scrollTo(target, {
        duration: 1.15,
        lerp: 0,
        easing: t => 1 - Math.pow(1 - t, 4),
        onComplete: () => {
          if (event.detail !== 0 || !target.isConnected) return;
          if (!target.hasAttribute("tabindex")) {
            target.tabIndex = -1;
            target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
          }
          target.focus({ preventScroll: true });
        },
      });
    };
    if (redesign) document.addEventListener("click", followAnchor);
    // Native scrolling remains usable if the optional enhancement cannot load.
    const safelyConfigure = () => { void configure().catch(() => {}); };
    safelyConfigure();
    motion.addEventListener("change", safelyConfigure);
    pointer.addEventListener("change", safelyConfigure);
    return () => {
      generation++;
      document.removeEventListener("click", followAnchor);
      motion.removeEventListener("change", safelyConfigure);
      pointer.removeEventListener("change", safelyConfigure);
      if (redesign) lenis?.stop();
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
