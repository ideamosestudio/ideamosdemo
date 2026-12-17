"use client";
import type { BlogPost } from "../lib/blog";
export default function GuideFile({ post, steps }: { post: BlogPost; steps: string[] }) {
  return (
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
      Descargar guía y lista de control (.txt)
    </button>
  );
}
