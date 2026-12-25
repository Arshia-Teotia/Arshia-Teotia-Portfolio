import { useEffect } from 'react';
import { finePointer, reducedMotion } from './env';

/**
 * All pointer and scroll effects, delegated from the document so sections only
 * need data attributes: data-magnetic, data-tilt, data-float="depth",
 * data-parallax="speed", data-cursor="label".
 */
export function useInteractions() {
  useEffect(() => {
    if (reducedMotion()) return;
    const root = document.documentElement;
    const fine = finePointer();
    const dot = document.querySelector<HTMLElement>('.cursor-dot');
    const ring = document.querySelector<HTMLElement>('.cursor-ring');
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, dirty = true;
    let magnet: HTMLElement | null = null;
    let tilted: HTMLElement | null = null;
    if (fine) root.classList.add('has-cursor');

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX; y = e.clientY; dirty = true;
      const t = e.target as Element;

      const hot = t.closest<HTMLElement>('a, button, summary, [data-cursor]');
      const typing = !!t.closest('input, textarea');
      ring?.classList.toggle('is-hot', !!hot);
      ring?.classList.toggle('is-hidden', typing);
      if (ring) ring.dataset.label = t.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';

      const m = t.closest<HTMLElement>('[data-magnetic]');
      if (magnet && magnet !== m) magnet.style.translate = '';
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.translate = `${(x - r.left - r.width / 2) * 0.22}px ${(y - r.top - r.height / 2) * 0.32}px`;
      }
      const c = t.closest<HTMLElement>('[data-tilt]');
      if (tilted && tilted !== c) tilted.style.transform = '';
      tilted = c;
      if (c) {
        const r = c.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
        c.style.transform = `perspective(900px) rotateX(${-py * 7}deg) rotateY(${px * 9}deg)`;
      }
    };

    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('input, textarea, select')) return;
      const r = document.createElement('span');
      r.className = 'ripple';
      r.style.left = `${e.clientX}px`; r.style.top = `${e.clientY}px`;
      r.addEventListener('animationend', () => r.remove());
      document.body.appendChild(r);
      if (ring) { ring.dataset.label = ''; ring.classList.remove('is-hot'); }
    };

    const onScroll = () => { dirty = true; };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (fine && dot && ring) {
        dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      if (!dirty) return;
      dirty = false;
      const h = window.innerHeight, w = window.innerWidth;
      const max = root.scrollHeight - h;
      root.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0));
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < -100 || r.top > h + 100) return;
        el.style.translate = `0 ${((r.top + r.height / 2 - h / 2) * Number(el.dataset.parallax)).toFixed(1)}px`;
      });
      if (fine && x >= 0) {
        const nx = x / w - 0.5, ny = y / h - 0.5;
        document.querySelectorAll<HTMLElement>('[data-float]').forEach((el) => {
          const d = Number(el.dataset.float);
          el.style.translate = `${(-nx * d).toFixed(1)}px ${(-ny * d).toFixed(1)}px`;
        });
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}
