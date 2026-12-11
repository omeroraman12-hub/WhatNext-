"use client";
import { useEffect, useRef } from "react";
type N = { x: number; y: number; z: number; p: number; d: number };
const COL = ["#F5F3FF", "#21D4FD", "#7657FF", "#C084FC", "#21D4FD"];
export default function Hero3D() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!, ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes: N[] = [{ x: 0, y: 0, z: 0, p: -1, d: 0 }];
    let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const grow = (i: number, dir: number[], depth: number) => {
      if (depth >= 4) return;
      const k = depth === 0 ? 5 : depth < 2 ? 3 : 2;
      for (let j = 0; j < k; j++) {
        const a = [dir[0] + (rnd() - 0.5) * 1.8, dir[1] + (rnd() - 0.5) * 1.8, dir[2] + (rnd() - 0.5) * 1.8];
        const L = Math.hypot(a[0], a[1], a[2]) || 1, len = 1.15 - depth * 0.2, n = nodes[i];
        nodes.push({ x: n.x + (a[0] / L) * len, y: n.y + (a[1] / L) * len, z: n.z + (a[2] / L) * len, p: i, d: depth + 1 });
        grow(nodes.length - 1, [a[0] / L, a[1] / L, a[2] / L], depth + 1);
      }
    };
    grow(0, [0, 0, 0], 0);
    let w = 0, h = 0, raf = 0, t = 0; const tgt = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    const resize = () => { const r = c.getBoundingClientRect(), d = devicePixelRatio || 1; w = r.width; h = r.height; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const move = (e: PointerEvent) => { tgt.x = (e.clientX / innerWidth - 0.5) * 2; tgt.y = (e.clientY / innerHeight - 0.5) * 2; };
    const frame = () => {
      t += 0.004; cur.x += (tgt.x - cur.x) * 0.05; cur.y += (tgt.y - cur.y) * 0.05;
      const ay = t + cur.x * 0.7, ax = cur.y * 0.45, cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      const unit = Math.min(w, h) * 0.2;
      const P = nodes.map((n) => { const x1 = n.x * cy + n.z * sy, z1 = -n.x * sy + n.z * cy, y2 = n.y * cx - z1 * sx, z2 = n.y * sx + z1 * cx, s = 6 / (6 + z2); return { x: w / 2 + x1 * s * unit, y: h / 2 + y2 * s * unit, s, z: z2 }; });
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((n, i) => { if (n.p < 0) return; const a = P[n.p], b = P[i]; ctx.strokeStyle = COL[n.d] + "55"; ctx.lineWidth = Math.max(0.5, 1.6 * b.s); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        const f = (t * 40 + i * 0.37) % 1; ctx.fillStyle = "#F5F3FF"; ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 1.3, 0, 7); ctx.fill(); ctx.globalAlpha = 1; });
      [...P.keys()].sort((a, b) => P[b].z - P[a].z).forEach((i) => { const p = P[i], n = nodes[i]; if (i === 0) return;
        const r = (5 - n.d) * 1.6 * p.s + 1.5; const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4); g.addColorStop(0, COL[n.d] + "aa"); g.addColorStop(1, COL[n.d] + "00");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, 7); ctx.fill(); ctx.fillStyle = COL[n.d]; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); });
      const o = P[0], rg = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, 70); rg.addColorStop(0, "rgba(118,87,255,.9)"); rg.addColorStop(1, "rgba(118,87,255,0)");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(o.x, o.y, 70, 0, 7); ctx.fill();
      ctx.fillStyle = "#F5F3FF"; ctx.font = "700 34px ui-sans-serif,system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("?", o.x, o.y + 2);
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    resize(); frame();
    const ro = new ResizeObserver(() => { resize(); if (reduce) frame(); }); ro.observe(c);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={cv} role="img" aria-label="Interactive 3D web of branching possibilities" className="h-full w-full" />;
}
