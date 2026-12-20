// Add an XMP credit to curated original WebP files, without decoding or
// recompressing the image. Never overwrite a third party's metadata.
import { readFile, writeFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const credit = Buffer.from(`<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" photoshop:Credit="Ideamos" photoshop:Source="https://ideamos.com.ar/"><dc:creator><rdf:Seq><rdf:li>Ideamos</rdf:li></rdf:Seq></dc:creator></rdf:Description></rdf:RDF></x:xmpmeta>`);

function chunk(type, data) {
  const out = Buffer.alloc(8 + data.length + data.length % 2);
  out.write(type, 0, "ascii");
  out.writeUInt32LE(data.length, 4);
  data.copy(out, 8);
  return out;
}

export function addCredit(source) {
  if (source.toString("ascii", 0, 4) !== "RIFF" || source.toString("ascii", 8, 12) !== "WEBP" ||
      source.readUInt32LE(4) !== source.length - 8) throw Error("Invalid WebP");
  for (let offset = 12; offset < source.length;) {
    const length = source.readUInt32LE(offset + 4);
    if (source.toString("ascii", offset, offset + 4) === "XMP ") {
      if (source.subarray(offset + 8, offset + 8 + length).equals(credit)) return source;
      throw Error("Existing XMP, check attribution manually");
    }
    offset += 8 + length + length % 2;
    if (offset > source.length) throw Error("Truncated WebP");
  }
  const first = source.toString("ascii", 12, 16);
  let header = Buffer.alloc(0);
  if (first === "VP8 ") {
    const canvas = Buffer.alloc(10);
    canvas.writeUIntLE((source.readUInt16LE(26) & 0x3fff) - 1, 4, 3);
    canvas.writeUIntLE((source.readUInt16LE(28) & 0x3fff) - 1, 7, 3);
    header = chunk("VP8X", canvas);
  } else if (first !== "VP8X") {
    throw Error("Unsupported WebP encoding");
  }
  const out = Buffer.concat([source.subarray(0, 12), header, source.subarray(12), chunk("XMP ", credit)]);
  out[20] |= 0x04;
  out.writeUInt32LE(out.length - 8, 4);
  return out;
}

// Explicitly selected collections. Do not include client work or third-party logos.
export async function originals() {
  const list = ["blog/renovar-sitio-web.webp"];
  for (const folder of ["organico", "ideamos-icons", "edicion", "portadas"]) {
    for (const name of await readdir("public/media/" + folder)) {
      if (!name.endsWith(".webp")) continue;
      if (folder === "edicion" && !name.startsWith("ads-")) continue;
      if (folder === "portadas" && !/(^|-)(ads|seo|ideamos|pymes)(-|\.)/.test(name)) continue;
      list.push(join(folder, name));
    }
  }
  return list.map(name => join("public/media", name));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const path of await originals()) {
    const source = await readFile(path);
    const result = addCredit(source);
    if (source !== result) await writeFile(path, result);
  }
}
