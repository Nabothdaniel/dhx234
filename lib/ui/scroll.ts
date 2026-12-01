export const clamp01 = (value: number): number => Math.min(Math.max(value, 0), 1);

/** Runs `update` now, then at most once per frame while the page scrolls or resizes. Returns a stop function. */
export function onScrollFrame(update: () => void): () => void {
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}
