import { useEffect, useRef } from 'react';
import { reducedMotion } from '../hooks/env';

/**
 * The signature piece: scattered points that gather into a three-dimensional
 * blossom. The pointer pulls it apart, a click bursts it, and it finds its way back.
 */

interface P {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  tz: number;
  size: number;
  hue: number;
  phase: number;
}

export default function Blossom() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');

if (!context) return;

const ctx = context as CanvasRenderingContext2D;

    const still = reducedMotion();
    const small = window.innerWidth < 760;
    const COUNT = small ? 1000 : 2400;

    let w = 0;
    let h = 0;
    let R = 0;
    let raf = 0;
    let visible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      nx: 0,
      ny: 0,
    };

    // Deterministic noise keeps the flower the same on every visit.
    let seed = 11;

    const rnd = () =>
      (seed = (seed * 16807) % 2147483647) / 2147483647;

    const points: P[] = Array.from({ length: COUNT }, (_, i) => {
      const k = i / COUNT;

      let tx: number;
      let ty: number;
      let tz: number;
      let hue: number;
      let size: number;

      if (k < 0.07) {
        // Heart of the flower
        const a = rnd() * Math.PI * 2;
        const r = Math.sqrt(rnd()) * 0.15;

        tx = Math.cos(a) * r;
        ty = Math.sin(a) * r;
        tz = 0.15 - r;
        hue = 2;
        size = 1.5;
      } else if (k < 0.9) {
        // Three rings of five petals
        const layer = i % 3;
        const petal = Math.floor(i / 3) % 5;
        const len = [1, 0.7, 0.43][layer];

        const base =
          (petal / 5) * Math.PI * 2 +
          layer * (Math.PI / 5) -
          Math.PI / 2;

        const kind = rnd();
        const u = kind < 0.6 ? rnd() : Math.pow(rnd(), 0.7);
        const v =
          kind < 0.6
            ? rnd() < 0.5 ? -1 : 1
            : kind < 0.72 ? 0 : rnd() * 2 - 1;

        const half =
          0.36 *
          Math.pow(
            Math.sin(Math.PI * Math.min(0.04 + u * 0.93, 1)),
            0.8
          ) *
          (0.55 + u * 0.55);

        const notch =
          1 -
          0.09 *
            Math.max(0, 1 - Math.abs(v) * 3) *
            (u > 0.92 ? 1 : 0);

        const along = u * len * notch;
        const across = v * half * len;

        tx = Math.cos(base) * along - Math.sin(base) * across;
        ty = Math.sin(base) * along + Math.cos(base) * across;

        const r = Math.hypot(tx, ty);

        tz = r * r * (0.28 + layer * 0.24) - 0.12;
        hue = kind < 0.6 ? 0 : 1;
        size = kind < 0.6 ? 1.55 : 0.95;
      } else {
        // Surrounding sky
        const a = rnd() * Math.PI * 2;
        const r = 1.05 + rnd() * 0.7;

        tx = Math.cos(a) * r;
        ty = Math.sin(a) * r;
        tz = rnd() - 0.5;
        hue = 3;
        size = 0.5 + rnd() * 1.4;
      }

      return {
        x: (rnd() - 0.5) * 3.4,
        y: (rnd() - 0.5) * 3,
        z: rnd() - 0.5,
        vx: 0,
        vy: 0,
        tx,
        ty,
        tz,
        size,
        hue,
        phase: rnd() * 6.28,
      };
    });

    const stars = points
      .filter((p) => p.hue === 3)
      .slice(0, 14);

    const colors = [
      '#ff8db5',
      '#d96fae',
      '#ffd9a8',
      '#c9d0ea',
    ];

    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      w = canvas.clientWidth;
      h = canvas.clientHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      R = Math.min(w, h) * 0.44;

      if (still) draw(performance.now());
    };

    function draw(now: number) {
      const t = (now - start) / 1000;

      const gather = still
        ? 1
        : Math.min(1, Math.max(0, (t - 0.25) / 2.4));

      const yaw = still
        ? -0.25
        : -0.2 + Math.sin(t * 0.22) * 0.22 + pointer.nx * 0.55;

      const pitch = still
        ? 0.35
        : 0.38 + pointer.ny * 0.4;

      const spin = still ? 0 : t * 0.035;

      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const cs = Math.cos(spin);
      const ss = Math.sin(spin);

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      const proj = new Map<P, [number, number]>();

      for (const p of points) {
        if (still) {
          p.x = p.tx;
          p.y = p.ty;
          p.z = p.tz;
        } else {
          const rx = p.tx * cs - p.ty * ss;
          const ry = p.tx * ss + p.ty * cs;

          const k = 0.0005 + gather * 0.014;

          p.vx += (rx - p.x) * k;
          p.vy += (ry - p.y) * k;
          p.z += (p.tz - p.z) * 0.04;

          p.vx *= 0.88;
          p.vy *= 0.88;

          p.x += p.vx;
          p.y += p.vy;
        }

        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;

        const y1 = p.y * cp - z1 * sp;
        const z2 = p.y * sp + z1 * cp;

        const scale = 2.8 / (2.8 - z2);

        const sx = w / 2 + x1 * R * scale;
        const syy = h / 2 + y1 * R * scale;

        const dx = sx - pointer.x;
        const dy = syy - pointer.y;
        const d2 = dx * dx + dy * dy;

        if (!still && d2 < 8100 && d2 > 0.1) {
          const f = (1 - Math.sqrt(d2) / 90) * 0.011;
          const d = Math.sqrt(d2);

          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }

        proj.set(p, [sx, syy]);

        ctx.globalAlpha = Math.max(
          0.15,
          Math.min(
            1,
            0.82 +
              z2 * 0.5 +
              (p.hue === 3
                ? Math.sin(t * 1.3 + p.phase) * 0.25
                : 0)
          )
        );

        ctx.fillStyle = colors[p.hue];

        const s = p.size * scale * (small ? 1.35 : 1.7);

        ctx.fillRect(
          sx - s / 2,
          syy - s / 2,
          s,
          s
        );
      }

      // Constellation lines between neighbouring sky stars.
      ctx.strokeStyle = '#c9d0ea';
      ctx.lineWidth = 0.6;

      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const a = proj.get(stars[i])!;
          const b = proj.get(stars[j])!;

          const d = Math.hypot(
            a[0] - b[0],
            a[1] - b[1]
          );

          if (d < R * 0.75) {
            ctx.globalAlpha =
              0.28 * (1 - d / (R * 0.75)) * gather;

            ctx.beginPath();
            ctx.moveTo(...a);
            ctx.lineTo(...b);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
    }

    const loop = (now: number) => {
      draw(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();

      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;

      pointer.nx = e.clientX / window.innerWidth - 0.5;
      pointer.ny = e.clientY / window.innerHeight - 0.5;
    };

    const leave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const burst = (e: PointerEvent) => {
      move(e);

      for (const p of points) {
        p.vx += (Math.random() - 0.5) * 0.11;
        p.vy += (Math.random() - 0.5) * 0.11;
      }
    };

    // Find the correct interaction container for either instance.
    // Hero uses .hero; Footer uses .footer.
    const interactionTarget =
      canvas.closest<HTMLElement>('.hero, .footer') ??
      canvas.parentElement;

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    resize();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;

      if (visible && !raf && !still) {
        raf = requestAnimationFrame(loop);
      }
    });

    io.observe(canvas);

    if (!still && interactionTarget) {
      interactionTarget.addEventListener('pointermove', move);
      interactionTarget.addEventListener('pointerleave', leave);
      interactionTarget.addEventListener('pointerup', leave);
      interactionTarget.addEventListener('pointerdown', burst);
    }

    return () => {
      cancelAnimationFrame(raf);

      ro.disconnect();
      io.disconnect();

      if (interactionTarget) {
        interactionTarget.removeEventListener('pointermove', move);
        interactionTarget.removeEventListener('pointerleave', leave);
        interactionTarget.removeEventListener('pointerup', leave);
        interactionTarget.removeEventListener('pointerdown', burst);
      }
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="blossom"
      role="img"
      aria-label="Points of light gathering into a blossom"
    />
  );
}
