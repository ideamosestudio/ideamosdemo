"use client";

import { useEffect } from "react";

const copyBlocks = [
  "p", "blockquote", "[data-copy]",
  ".section-heading > span", ".human-copy > span", ".shops-heading > span",
  ".md-section header > span", ".md-copy > div", ".pw-intro > span", ".pw-copy > div",
  ".pricing-intro-copy > span", ".service-heading > h3", ".shops-intro-copy > h4",
  ".md-copy > h4", ".service-directory__detail", ".module-base > h3",
].join(", ");
const excluded = "nav, button, [role=button], label, form, summary, [role=status], .site-cta, .cta-glow, .orange-cta, [aria-hidden=true]";
const inlineCopy = "span, a, b, strong, i, em, mark, s, u";
const descriptive = /(?:^|[-_])(?:lead|description|desc|subtitle|subhead|bajada|blurb|promise|intro|copy|summary|support|detail)(?:$|[-_])/i;
const annotation = /(?:^|[-_])(?:eyebrow|kicker|tag|badge|label|availability|overline|caption|meta|date|index|number|status|notice|assurance|byline|location|result-count)(?:$|[-_])/i;

function isAnnotation(element: HTMLElement) {
  return [...element.classList].some(name => annotation.test(name))
    || element.matches("p:has(+ :is(h1,h2)), .section-heading > p:first-child, .shops-heading > p:first-child");
}

function isCopyBlock(element: HTMLElement) {
  if (element.closest(excluded) || isAnnotation(element)) return false;
  if (element.matches("p:has(+ :is(h3,h4))") && element.textContent === element.textContent?.toUpperCase()) return false;
  if (element.matches(copyBlocks)) return true;
  return [...element.classList].some(name => descriptive.test(name))
    && [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
}

export default function MobileCopySize() {
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 700px)");
    const original = new Map<HTMLElement, [value: string, priority: string]>();
    let frame = 0;

    function restore() {
      for (const [element, [value, priority]] of original) {
        element.style.setProperty("font-size", value, priority);
      }
      original.clear();
    }

    function update() {
      frame = 0;
      restore();
      if (!mobile.matches) return;

      const copy = new Set<HTMLElement>();
      for (const element of document.body.querySelectorAll<HTMLElement>(`${copyBlocks}, span[class], div[class]`)) {
        if (!isCopyBlock(element)) continue;
        copy.add(element);
        for (const child of element.querySelectorAll<HTMLElement>(inlineCopy)) {
          if (!child.closest(excluded) && !isAnnotation(child)) copy.add(child);
        }
      }

      // Read every baseline before writing any size so that bold text and
      // other inline children receive the same increment as their paragraph.
      const sizes = [...copy].map(element => ({
        element, size: Number.parseFloat(getComputedStyle(element).fontSize),
      }));
      for (const { element, size } of sizes) {
        if (!Number.isFinite(size)) continue;
        original.set(element, [element.style.getPropertyValue("font-size"), element.style.getPropertyPriority("font-size")]);
        element.style.setProperty("font-size", `${size + 1}px`, "important");
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function handleContentChange() {
      if (mobile.matches) schedule();
    }

    const observer = new MutationObserver(records => {
      if (records.some(record => [...record.addedNodes, ...record.removedNodes].some(node => node instanceof HTMLElement))) {
        handleContentChange();
      }
    });
    function configure() {
      observer.disconnect();
      if (mobile.matches) observer.observe(document.body, { childList: true, subtree: true });
      schedule();
    }
    mobile.addEventListener("change", configure);
    window.addEventListener("resize", handleContentChange, { passive: true });
    configure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mobile.removeEventListener("change", configure);
      window.removeEventListener("resize", handleContentChange);
      restore();
    };
  }, []);

  return null;
}
