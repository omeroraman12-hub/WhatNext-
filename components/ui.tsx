"use client";
import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bookmark, Scale, Cpu, Cog, FlaskConical, HeartPulse, PenTool, TrendingUp, Brain, Clapperboard, Leaf, Hammer, Telescope, Puzzle, Palette, HeartHandshake, Flag, type LucideIcon, type LucideProps } from "lucide-react";
import { useStore } from "@/lib/store";

const ICONS: Record<string, LucideIcon> = { Cpu, Cog, FlaskConical, HeartPulse, PenTool, TrendingUp, Brain, Clapperboard, Scale, Leaf, Hammer, Telescope, Puzzle, Palette, HeartHandshake, Flag };
export const Icon = ({ n, ...p }: { n: string } & LucideProps) => { const C = ICONS[n] || Cpu; return <C {...p} />; };

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <span className="inline-flex items-baseline font-semibold tracking-tight" style={{ fontSize: size }}>
      What<span className="grad-text">Next</span>
      <motion.span className="grad-text ml-0.5 inline-block" animate={{ rotate: [0, -14, 8, 0] }} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2.5 }}>?</motion.span>
    </span>
  );
}
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
export function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 220, damping: 20 }), sy = useSpring(ry, { stiffness: 220, damping: 20 });
  return (
    <motion.div ref={ref} className={`group relative ${className}`} style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2); rx.set(-(py - 0.5) * max * 2); ref.current!.style.setProperty("--gx", `${px * 100}%`); ref.current!.style.setProperty("--gy", `${py * 100}%`); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(280px circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.12),transparent 60%)" }} />
    </motion.div>
  );
}
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 15 }), sy = useSpring(y, { stiffness: 250, damping: 15 });
  return <motion.div ref={ref} className={`inline-block ${className}`} style={{ x: sx, y: sy }}
    onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3); }}
    onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (l) => setV(Math.round(l)) }); return () => c.stop(); }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}
const pill = "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition";
export function SaveBtn({ id, label = false }: { id: string; label?: boolean }) {
  const { saved, toggleSave } = useStore(); const on = saved.includes(id);
  return <button onClick={(e) => { e.preventDefault(); toggleSave(id); }} aria-pressed={on} aria-label={on ? "Remove from My Path" : "Save to My Path"}
    className={`${pill} ${on ? "border-violet bg-violet/25 text-cloud" : "border-white/15 text-cloud/70 hover:bg-white/10"}`}><Bookmark size={14} fill={on ? "currentColor" : "none"} />{label && (on ? "Saved" : "Save")}</button>;
}
export function CompareBtn({ id, label = false }: { id: string; label?: boolean }) {
  const { compare, toggleCompare } = useStore(); const on = compare.includes(id);
  return <button onClick={(e) => { e.preventDefault(); toggleCompare(id); }} aria-pressed={on} aria-label={on ? "Remove from comparison" : "Add to comparison"}
    className={`${pill} ${on ? "border-cyan bg-cyan/20 text-cloud" : "border-white/15 text-cloud/70 hover:bg-white/10"}`}><Scale size={14} />{label && (on ? "Comparing" : "Compare")}</button>;
}
export function Meter({ value, max = 10, left, right, color = "#7657FF" }: { value: number; max?: number; left: string; right: string; color?: string }) {
  return (
    <div>
      <div className="relative h-1.5 rounded-full bg-white/10">
        <motion.div className="absolute inset-y-0 left-0 rounded-full" style={{ background: `linear-gradient(90deg,#21D4FD,${color})` }} initial={{ width: 0 }} whileInView={{ width: `${(value / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} />
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-cloud/50"><span>{left}</span><span>{right}</span></div>
    </div>
  );
}
export function Radar({ axes, color = "#7657FF" }: { axes: { label: string; value: number }[]; color?: string }) {
  const [t, setT] = useState(0);
  useEffect(() => { const c = animate(0, 1, { duration: 1.2, ease: "easeOut", onUpdate: setT }); return () => c.stop(); }, []);
  const n = axes.length, C = 150, R = 95;
  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v]; };
  const poly = (f: (i: number) => number) => axes.map((_, i) => pt(i, f(i)).join(",")).join(" ");
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-sm" role="img" aria-label={"Interest profile: " + axes.map((a) => `${a.label} ${a.value.toFixed(1)} of 5`).join(", ")}>
      {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={poly(() => r)} fill="none" stroke="rgba(255,255,255,.1)" />)}
      {axes.map((a, i) => { const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.2); return <g key={a.label}><line x1={C} y1={C} x2={x} y2={y} stroke="rgba(255,255,255,.08)" /><text x={lx} y={ly} fill="#F5F3FF" opacity=".7" fontSize="9" textAnchor="middle" dominantBaseline="middle">{a.label}</text></g>; })}
      <polygon points={poly((i) => Math.max(0.04, (axes[i].value / 5) * t))} fill={color} fillOpacity=".28" stroke="#21D4FD" strokeWidth="2" strokeLinejoin="round" />
      {axes.map((a, i) => { const [x, y] = pt(i, Math.max(0.04, (a.value / 5) * t)); return <circle key={i} cx={x} cy={y} r="3" fill="#F5F3FF" />; })}
    </svg>
  );
}
export function CatArt({ color, seed, className = "" }: { color: string; seed: number; className?: string }) {
  const r = (n: number) => { const x = Math.sin(seed * 97.1 + n * 13.7) * 10000; return x - Math.floor(x); };
  const pts = Array.from({ length: 7 }, (_, i) => [14 + r(i) * 172, 12 + r(i + 9) * 96]);
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden>
      <defs><radialGradient id={`cg${seed}`}><stop offset="0" stopColor={color} stopOpacity=".85" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient></defs>
      <circle cx={pts[0][0]} cy={pts[0][1]} r="48" fill={`url(#cg${seed})`} />
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeOpacity=".55" strokeWidth="1" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={2 + r(i + 4) * 5} fill={i % 2 ? color : "none"} stroke={color} />)}
    </svg>
  );
}
export const Chip = ({ children, color = "#7657FF" }: { children: ReactNode; color?: string }) => <span className="inline-block rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: color + "26", color }}>{children}</span>;
