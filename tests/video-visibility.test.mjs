import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

test("los videos se mantienen al invertir el scroll y se pausan fuera de pantalla", async () => {
  const source = await readFile(new URL("../lib/video-visibility.ts", import.meta.url), "utf8");
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const motion = Object.assign(new EventTarget(), { matches: false });
  const document = Object.assign(new EventTarget(), { hidden: false, querySelector: () => null });
  const timers = new Map();
  let id = 0;
  const window = {
    matchMedia: () => motion,
    setTimeout(fn) { timers.set(++id, fn); return id; },
    clearTimeout(key) { timers.delete(key); },
  };
  let intersect;
  class Observer {
    constructor(callback) { intersect = callback; }
    observe() {}
    disconnect() { intersect = null; }
  }
  const exports = {};
  new Function("exports", "window", "document", "IntersectionObserver", js)(exports, window, document, Observer);
  const video = { paused: true, pause() { this.paused = true; } };
  const stop = exports.observeVideoVisibility(video, (visible, reduced) => {
    video.paused = !visible || reduced;
  });
  const enter = { isIntersecting: true, intersectionRatio: .04 };
  const leave = { isIntersecting: false, intersectionRatio: 0 };
  intersect([enter]);
  assert.equal(video.paused, false);
  intersect([leave]);
  assert.equal(video.paused, false);
  intersect([leave, enter]);
  assert.equal(timers.size, 0);
  assert.equal(video.paused, false);
  intersect([leave]);
  assert.equal(timers.size, 1);
  for (const fn of timers.values()) fn();
  assert.equal(video.paused, true);
  intersect([enter]);
  document.hidden = true;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(video.paused, true);
  document.hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(video.paused, false);
  motion.matches = true;
  motion.dispatchEvent(new Event("change"));
  assert.equal(video.paused, true);
  motion.matches = false;
  motion.dispatchEvent(new Event("change"));
  assert.equal(video.paused, false);
  intersect([leave]);
  stop();
  assert.equal(video.paused, true);
  assert.equal(timers.size, 0);
  assert.equal(intersect, null);
});
