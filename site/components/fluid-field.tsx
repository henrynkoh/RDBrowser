"use client";

import { useEffect, useRef } from "react";

type Blob = {
  cx: number;
  cy: number;
  r: number;
  color: string;
};

export function FluidField({ theme }: { theme: "light" | "dark" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dark = theme === "dark";
    const blobs: Blob[] = dark
      ? [
          { cx: 0.74, cy: 0.38, r: 0.46, color: "rgba(226, 58, 134, 0.38)" },
          { cx: 0.22, cy: 0.72, r: 0.4, color: "rgba(90, 18, 52, 0.55)" },
          { cx: 0.48, cy: 0.18, r: 0.3, color: "rgba(194, 23, 106, 0.22)" },
        ]
      : [
          { cx: 0.78, cy: 0.32, r: 0.42, color: "rgba(194, 23, 106, 0.2)" },
          { cx: 0.18, cy: 0.74, r: 0.38, color: "rgba(194, 23, 106, 0.1)" },
          { cx: 0.5, cy: 0.12, r: 0.28, color: "rgba(49, 64, 86, 0.08)" },
        ];

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const paint = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const pw = Math.max(1, Math.floor(w * dpr));
      const ph = Math.max(1, Math.floor(h * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      blobs.forEach((blob, index) => {
        const drift = reduce ? 0 : 1;
        const ox = Math.sin(time / 4200 + index) * w * 0.07 * drift;
        const oy = Math.cos(time / 5300 + index * 1.4) * h * 0.06 * drift;
        const radius = blob.r * Math.max(w, h);
        const gradient = ctx.createRadialGradient(blob.cx * w + ox, blob.cy * h + oy, 0, blob.cx * w + ox, blob.cy * h + oy, radius);
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      });
      if (!reduce) raf = requestAnimationFrame(paint);
    };

    raf = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(raf);
  }, [theme]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
