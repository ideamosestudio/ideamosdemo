"use client";
import { useState } from "react";
import type { BlogPost } from "../lib/blog";
export default function GuideFile({ post, steps }: { post: BlogPost; steps: string[] }) {
  const [failed, fail] = useState(false);
  return (
    <>
      <button
        className="sector-file"
        type="button"
        onClick={async () => {
          fail(false);
          try {
            const { saveSheet } = await import("./worksheet");
            await saveSheet(
              "Guía práctica de Ideamos",
              [
                post.title,
                post.intro,
                "• Lista de control",
                ...steps.map((s) => "[ ] " + s),
                ...post.sections.flatMap((part) => [
                  "• " + part.title,
                  ...part.paragraphs,
                  ...(part.checklist ?? []).map((s) => "[ ] " + s),
                ]),
                "https://ideamos.com.ar/blog/" + post.slug + "/",
              ].join("\n"),
            );
          } catch {
            fail(true);
          }
        }}
      >
        Descargar guía y lista de control en PDF
      </button>
      {failed && <span role="alert">No se pudo guardar el PDF. Podés descargar la versión editable.</span>}
      <button
        type="button"
        className="sector-file"
        onClick={() => {
          const body = [
            post.title,
            "Ideamos · https://ideamos.com.ar/blog/" + post.slug + "/",
            post.intro,
            ...steps.map((v) => "[ ] " + v),
            ...post.sections.flatMap((section) => [
              section.title.toUpperCase(),
              ...section.paragraphs,
              ...(section.checklist ?? []).map((item) => "[ ] " + item),
            ]),
          ].join("\r\n\r\n");
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob(["\uFEFF", body], { type: "text/plain;charset=utf-8" }));
          a.download = "Ideamos-" + (post.sector ?? post.slug.split("/").pop()) + ".txt";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }}
      >
        Versión editable (.txt)
      </button>
    </>
  );
}
