// Subtle 3D tilt toward the cursor for [data-tilt] containers: rotates the first child.
// Fine pointers only; disabled for reduced motion.
export function initTilt(maxX = 8, maxY = 6) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]:not([data-tilt-on])').forEach((el) => {
    el.dataset.tiltOn = '';
    const inner = el.firstElementChild as HTMLElement;
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        inner.style.setProperty('--ry', `${(x * maxX).toFixed(2)}deg`);
        inner.style.setProperty('--rx', `${(-y * maxY).toFixed(2)}deg`);
      });
    });
    el.addEventListener('pointerleave', () => { inner.style.setProperty('--rx', '0deg'); inner.style.setProperty('--ry', '0deg'); });
  });
}
