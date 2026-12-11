"use client";
import { useEffect, useRef } from "react";
export default function Ambient() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!, ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0; const m = { x: -999, y: -999 };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = Array.from({ length: innerWidth < 700 ? 35 : 75 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00025, vy: (Math.random() - 0.5) * 0.00025, r: Math.random() * 1.4 + 0.5 }));
    const resize = () => { const d = devicePixelRatio || 1; w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const move = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY; const s = document.documentElement.style; s.setProperty("--mx", e.clientX + "px"); s.setProperty("--my", e.clientY + "px"); };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduce) { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; }
        const x = p.x * w, y = p.y * h, d = Math.hypot(x - m.x, y - m.y);
        ctx.fillStyle = d < 170 ? "rgba(33,212,253,.9)" : "rgba(192,132,252,.4)";
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, 7); ctx.fill();
        if (d < 170) { ctx.strokeStyle = `rgba(118,87,255,${1 - d / 170})`; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    addEventListener("resize", resize); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
  }, []);
  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-20 bg-navy" />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10" style={{ background: "radial-gradient(520px circle at var(--mx) var(--my),rgba(118,87,255,.20),transparent 60%),radial-gradient(900px circle at 90% -10%,rgba(33,212,253,.12),transparent 60%),radial-gradient(800px circle at 0% 100%,rgba(192,132,252,.10),transparent 60%)" }} />
      <canvas ref={cv} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
    </>
  );
}
