// Run last, after every rewrite of the trusted static export. A fixed nonce
// would be reusable on Pages. Hash the final script bytes for each document.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const cache = new Map();
const digest = data => "sha256-" + createHash("sha256").update(data).digest("base64");
const policyTag = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"\s*\/?>/i;

for (const file of readdirSync(root, {recursive: true})) {
  if (!file.endsWith(".html")) continue;
  const path = join(root, file);
  let html = readFileSync(path, "utf8");
  if (!/<script\b/i.test(html)) continue;
  const existing = html.match(policyTag);
  if (!existing) throw new Error("Missing baseline CSP in " + file);
  const hashes = new Set();
  function integrity(tag, src) {
    const chunk = src.match(/^\/(?:[\w.-]+\/)*(_next\/static\/chunks\/[\w.-]+\.js)$/);
    if (!chunk && src !== "directorio.js") throw new Error("Unexpected script in " + file);
    const asset = chunk ? join(root, chunk[1]) : join(dirname(path), src);
    if (!cache.has(asset)) cache.set(asset, digest(readFileSync(asset)));
    const hash = cache.get(asset);
    hashes.add(hash);
    return tag.replace(/\s+integrity="[^"]*"/, "").replace(/(\/?>)$/, ' integrity="' + hash + '"$1');
  }
  // Next generates quoted src attributes and escapes script terminators in
  // its data. Reject unknown markup rather than shipping a broken export.
  let count = 0;
  const expected = html.match(/<script\b/gi).length;
  html = html.replace(/(<script\b[^>]*>)([\s\S]*?)<\/script>/gi, (all, tag, body) => {
    count++;
    const src = tag.match(/\ssrc="([^"]+)"/i);
    if (src) return integrity(tag, src[1]) + body + "</script>";
    if (tag.includes('type="application/ld+json"')) return all;
    const known = body.startsWith('(globalThis["TURBOPACK"]') ||
      body.startsWith("(self.__next_f=") || body.startsWith("self.__next_f.push(") ||
      (tag.includes("data-industrial-start") && body.startsWith("(function startIndustrialPage(")) ||
      (file === "seguimiento-comercial.html" && body.trimStart().startsWith("const get=id=>"));
    if (!known || /\ssrc\s*=/i.test(tag)) throw new Error("Unexpected inline script in " + file);
    hashes.add(digest(body.replace(/\r\n?/g, "\n")));
    return all;
  });
  if (count !== expected) throw new Error("Unmatched script in " + file);
  html = html.replace(/<link\b[^>]*\sas="script"[^>]*>/g, tag =>
    integrity(tag, tag.match(/\shref="([^"]+)"/)[1]));

  // CSP3 uses hashes and delegates to dynamically loaded scripts (Next, GTM,
  // reCAPTCHA). Older browsers fall back to the limited source list.
  const fallback = html.includes("/_next/") ?
    " 'self' https://www.googletagmanager.com https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/" : " 'self'";
  const base = existing[1].replaceAll("&#x27;", "'").split(";").map(v => v.trim())
    .filter(v => v && !/^script-src(?:-attr)?\s/.test(v));
  const sources = Array.from(hashes, hash => "'" + hash + "'").join(" ");
  const policy = [...base, "script-src " + sources + " 'strict-dynamic'" + fallback, "script-src-attr 'none'"].join("; ");
  const meta = '<meta http-equiv="Content-Security-Policy" content="' + policy + '"/>';
  html = html.replace(policyTag, "").replace(/<meta charset="utf-8"\s*\/?>/i, start => start + meta);
  if (html.indexOf(meta) < 0 || html.indexOf(meta) > html.indexOf("<script")) throw new Error(file);
  writeFileSync(path, html);
}
