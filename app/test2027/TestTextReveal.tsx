"use client";

import { useEffect } from "react";

const selectors = [
  "#soluciones-digitales h2", "#soluciones-digitales [class*='description']",
  "#soluciones-digitales-bento h2", "#soluciones-digitales-bento h3",
  "#soluciones-digitales-bento [class*='intro'] > p", "#soluciones-digitales-bento a[data-bento-reveal] > p",
  ".statement-copyblock > h2", ".statement-copyblock > h3", ".statement-copyblock > .statement-copy",
  ".ecommerce .section-heading h2", ".ecommerce .section-heading > span",
  ".ecommerce .shop-column article h3", ".ecommerce .shop-column article p",
  ".google-content > h2", ".google-content > h3", ".google-content > .body-copy",
  ".pdw-heading > h2", ".pdw-heading > span", ".home-testimonials__copy h2",
  ".home-advisory .human-copy > h2", ".home-advisory .human-copy > span",
  ".editorial-footer .ef-title", ".editorial-footer .ef-lead",
].join(", ");

const clamp = (value: number) => Math.max(0, Math.min(1, value));

type Reveal = {
  element: HTMLElement;
  pieces: HTMLElement[];
  visible: HTMLElement[];
  restore: (() => void)[];
  progress: number;
};

function prepare(element: HTMLElement): Reveal {
  const pieces: HTMLElement[] = [];
  const restore: (() => void)[] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  for (const node of nodes) {
    if (!node.data.trim()) continue;
    // Keep gradient accents intact so the original letterforms stay unclipped.
    const accent = node.parentElement?.closest<HTMLElement>("[data-terracotta-accent], #test2027-soluciones > span, .ef-title > span");
    if (accent) {
      if (pieces.includes(accent)) continue;
      accent.dataset.scrollPiece = "";
      pieces.push(accent);
      restore.push(() => {
        delete accent.dataset.scrollPiece;
        accent.style.removeProperty("opacity");
        accent.style.removeProperty("filter");
      });
      continue;
    }
    const fragment = document.createDocumentFragment();
    const replacements: Node[] = [];
    for (const part of node.data.split(/(\s+)/u)) {
      if (!part) continue;
      if (/^\s+$/u.test(part)) {
        const space = document.createTextNode(part);
        replacements.push(space);
        fragment.append(space);
      } else {
        const word = document.createElement("span");
        word.dataset.scrollWord = "";
        word.dataset.scrollPiece = "";
        word.textContent = part;
        pieces.push(word);
        replacements.push(word);
        fragment.append(word);
      }
    }
    node.replaceWith(fragment);
    restore.push(() => {
      const parent = replacements[0]?.parentNode;
      if (!parent) return;
      parent.insertBefore(node, replacements[0]);
      replacements.forEach(part => part.parentNode?.removeChild(part));
    });
  }

  element.dataset.wordReveal = "";
  return { element, pieces, visible: [], restore, progress: -1 };
}

export default function TestTextReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".test2027-specular");
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = new Map<HTMLElement, Reveal>();
    let frame = 0;

    function clear(reveal: Reveal) {
      reveal.restore.forEach(restore => restore());
      delete reveal.element.dataset.wordReveal;
    }

    function register() {
      if (motion.matches) return;
      const added: Reveal[] = [];
      root!.querySelectorAll<HTMLElement>(selectors).forEach(element => {
        if (reveals.has(element)) return;
        const reveal = prepare(element);
        reveals.set(element, reveal);
        added.push(reveal);
      });
      added.forEach(measureWords);
      schedule();
    }

    function paint() {
      frame = 0;
      const viewport = window.innerHeight;
      const positions = Array.from(reveals.values(), reveal => ({
        reveal, top: reveal.element.getBoundingClientRect().top,
      }));
      for (const { reveal, top } of positions) {
        const progress = clamp((viewport * .96 - top) / (viewport * .34));
        if (progress === reveal.progress) continue;
        reveal.progress = progress;
        const { visible } = reveal;
        const stagger = Math.min(.1, .65 / Math.max(1, visible.length - 1));
        const extent = 1 + stagger * Math.max(0, visible.length - 1);
        visible.forEach((piece, index) => {
          const amount = progress === 1 ? 1 : clamp(progress * extent - index * stagger);
          // Direct styles avoid invalidating inherited variables on every frame.
          const opacity = amount === 1 ? "1" : (.1 + amount * .9).toFixed(3);
          if (piece.style.opacity === opacity) return;
          piece.style.opacity = opacity;
          piece.style.filter = amount === 1 ? "none" : "blur(" + (4 * (1 - amount)).toFixed(2) + "px)";
        });
      }
    }

    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(paint);
    }

    function measureWords(reveal: Reveal) {
      reveal.visible = reveal.pieces.filter(piece => piece.getClientRects().length > 0);
      reveal.progress = -1;
    }

    function resize() {
      reveals.forEach(measureWords);
      schedule();
    }

    // Testimonial slides replace their heading when the quote changes.
    const testimonials = root.querySelector(".home-testimonials");
    const slideObserver = new MutationObserver(() => {
      for (const [element, reveal] of reveals) {
        if (root.contains(element)) continue;
        clear(reveal);
        reveals.delete(element);
      }
      register();
    });
    if (testimonials) slideObserver.observe(testimonials, { childList: true });

    function handleMotionChange() {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        reveals.forEach(clear);
        reveals.clear();
      } else register();
    }

    register();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    motion.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", handleMotionChange);
      slideObserver.disconnect();
      reveals.forEach(clear);
    };
  }, []);

  return null;
}
