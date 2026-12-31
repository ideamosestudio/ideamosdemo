// A quick reversal at the edge of the viewport should not stop the decoder.
// Hidden tabs and unmounts still stop playback immediately.
export function observeVideoVisibility(
  video: HTMLVideoElement,
  onChange: (visible: boolean, reducedMotion: boolean) => void,
) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let pauseTimer: number | undefined;

  function sync() {
    window.clearTimeout(pauseTimer);
    const active = visible && !document.hidden && !document.querySelector("dialog[data-media-viewer][open]");
    onChange(active, motion.matches);
  }

  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1];
    visible = entry.isIntersecting;
    if (!visible && !video.paused && !document.hidden) {
      window.clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(sync, 220);
    } else {
      sync();
    }
  });

  observer.observe(video);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("ideamos-testimonial-closed", sync);
  return () => {
    window.clearTimeout(pauseTimer);
    observer.disconnect();
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    document.removeEventListener("ideamos-testimonial-closed", sync);
    if (!video.paused) video.pause();
  };
}
