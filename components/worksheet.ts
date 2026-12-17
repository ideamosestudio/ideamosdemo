import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
export async function saveSheet(title: string, text: string) {
  const pdf = await PDFDocument.create(),
    bold = await pdf.embedFont(StandardFonts.HelveticaBold),
    regular = await pdf.embedFont(StandardFonts.Helvetica);
  const black = rgb(0.07, 0.07, 0.08),
    orange = rgb(1, 0.37, 0.06);
  const clean = (s: string) =>
    Array.from(s.normalize("NFC"))
      .map((c) => (regular.getCharacterSet().includes(c.codePointAt(0)!) ? c : " "))
      .join("");
  function sheet() {
    const p = pdf.addPage([595, 842]);
    p.drawRectangle({ x: 0, y: 725, width: 595, height: 117, color: black });
    p.drawText("Ideamos", { x: 40, y: 788, font: bold, size: 17, color: orange });
    p.drawText(clean(title), { x: 40, y: 747, font: bold, size: 20, color: rgb(1, 1, 1) });
    p.drawText("ideamos.com.ar     /     Documento de trabajo", {
      x: 40,
      y: 30,
      font: regular,
      size: 10,
      color: black,
    });
    return p;
  }
  let p = sheet(),
    y = 680;
  for (const paragraph of text.split("\n")) {
    let line = "";
    const heading = paragraph.endsWith("?") || paragraph.startsWith("•");
    const font = heading ? bold : regular;
    const flush = () => {
      if (y < 62) {
        p = sheet();
        y = 680;
      }
      p.drawText(line, { x: 40, y, font, size: 12, color: black });
      line = "";
      y -= 18;
    };
    for (const word of clean(paragraph).split(/\s+/)) {
      if (font.widthOfTextAtSize(line + word, 12) > 506 && line) flush();
      for (const c of word) {
        if (font.widthOfTextAtSize(line + c, 12) > 506) flush();
        line += c;
      }
      line += " ";
    }
    flush();
    y -= 4;
  }
  const a = document.createElement("a");
  a.download = "Ideamos-" + title.replace(/[^a-z0-9]+/gi, "-") + ".pdf";
  a.href = URL.createObjectURL(new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
