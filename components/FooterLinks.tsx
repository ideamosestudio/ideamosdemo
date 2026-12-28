"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const mobile = () => window.matchMedia("(max-width: 850px)");
function subscribe(update: () => void) {
  const query = mobile();
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export default function FooterLinks({ title, standalone, children }: {
  title: string;
  standalone: boolean;
  children: ReactNode;
}) {
  const compact = useSyncExternalStore(subscribe, () => mobile().matches, () => false);
  const Heading = standalone ? "h2" : "h3";
  return compact ? (
    <details className="ef-menu">
      <summary><Heading>{title}</Heading></summary>
      {children}
    </details>
  ) : (
    <><Heading>{title}</Heading>{children}</>
  );
}
