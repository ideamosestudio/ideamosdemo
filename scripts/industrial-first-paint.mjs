// These static pages render their complete hero and links on the server.
// Let the browser decode the cover before parsing the interactive chunks.
import {readFile, readdir, writeFile} from "node:fs/promises";

function startIndustrialPage(chunks) {
  let started = false;
  function start() {
    if (started) return;
    started = true;
    for (const src of chunks) {
      const script = document.createElement("script");
      script.async = true;
      script.src = src;
      document.head.append(script);
    }
  }

  // Don't lose the first tap on a slow connection while React is starting.
  let openMenu = false;
  function rememberMenu(event) {
    if (event.target.closest?.(".mobile-menu-toggle")) openMenu = !openMenu;
  }
  document.addEventListener("click", rememberMenu, true);
  document.addEventListener("ideamos-menu-ready", event => {
    document.removeEventListener("click", rememberMenu, true);
    if (openMenu) event.target.click();
  }, {once:true});

  for (const type of ["pointerdown", "keydown", "scroll"]) {
    window.addEventListener(type, start, {once:true, passive:true});
  }
  const cover = document.querySelector("#hero picture img");
  if (!cover?.decode || document.hidden) return start();
  setTimeout(start, 500);
  cover.decode().then(() => requestAnimationFrame(() => requestAnimationFrame(start)), start);
}

const root = new URL("../out/diseno-web-industrial/", import.meta.url);
const directories = (await readdir(root, {withFileTypes:true})).filter(e => e.isDirectory() && !e.name.startsWith("__next."));
for (const file of ["index.html", "../rediseno-web/index.html", ...directories.map(e => e.name + "/index.html")]) {
  const path = new URL(file, root);
  const html = await readFile(path, "utf8");
  // Restrict this to the exact, unadorned local async tags produced by Next.
  // If the framework changes its markup, keep the original page intact.
  const chunks = [];
  const stripped = html.replace(/<script src="((?:\/[\w.-]+)*\/_next\/static\/chunks\/[\w.-]+\.js)" async=""><\/script>/g,
    (_, src) => { chunks.push(src); return ""; });
  if (!chunks.length || stripped.includes(' async=""') || !stripped.includes("</body>")) continue;
  const bootstrap = '<script data-industrial-start>(' + startIndustrialPage.toString() + ')(' + JSON.stringify(chunks) + ')</script>';
  await writeFile(path, stripped.replace("</body>", () => bootstrap + "</body>"));
}
