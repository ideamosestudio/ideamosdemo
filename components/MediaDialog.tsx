"use client";

import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from "react";

// Mount only while open. The native modal isolates the page and restores the
// trigger on close, including when React removes the viewer via its close button.
export default function MediaDialog(props: ComponentPropsWithoutRef<"dialog">) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} data-media-viewer {...props} />;
}
