"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { CATS, majorOf, catOf } from "@/lib/data";
import { radarAxes, rankMajors } from "@/lib/engine";
import { Radar, SaveBtn, CompareBtn } from "@/components/ui";

export default function MyPath() {
  const { saved, explored, profile, reset, ready } = useStore();
  if (!ready) return null;
  const ms = saved.map(majorOf).filter(Boolean) as NonNullable<ReturnType<typeof majorOf>>[];
  const top = profile ? rankMajors(profile).slice(0, 3) : [];
  const ang = (i: number) => (Math.PI * 2 * i) / CATS.length - Math.PI / 2;
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">My <span className="grad-text">Path</span></h1>
      <p className="mt-4 text-cloud/65">Everything you&rsquo;ve explored, saved on this device.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6"><h2 className="mb-3 text-sm uppercase tracking-widest text-cloud/50">Exploration map</h2>
          <svg viewBox="0 0 440 440" className="mx-auto w-full max-w-md" role="img" aria-label={`Exploration map: ${explored.length} of 10 fields explored, ${ms.length} majors saved`}>
            <circle cx="220" cy="220" r="130" fill="none" stroke="rgba(255,255,255,.07)" />
            {CATS.map((c, i) => { const x = 220 + Math.cos(ang(i)) * 130, y = 220 + Math.sin(ang(i)) * 130, on = explored.includes(c.id); return (
              <g key={c.id}><motion.line x1="220" y1="220" x2={x} y2={y} stroke={c.color} strokeOpacity={on ? 0.7 : 0.12} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} />
                <circle cx={x} cy={y} r={on ? 9 : 5} fill={on ? c.color : "#090B18"} stroke={c.color} /><text x={x} y={y + (y > 220 ? 24 : -16)} textAnchor="middle" fontSize="9" fill="#F5F3FF" opacity={on ? 0.9 : 0.4}>{c.name.split(" ")[0]}</text></g>); })}
            {ms.map((m, i) => { const ci = CATS.findIndex((c) => c.id === m.cat), a = ang(ci) + ((i % 3) - 1) * 0.16, x = 220 + Math.cos(a) * 190, y = 220 + Math.sin(a) * 190, px = 220 + Math.cos(ang(ci)) * 130, py = 220 + Math.sin(ang(ci)) * 130; return (
              <g key={m.id}><line x1={px} y1={py} x2={x} y2={y} stroke={catOf(m.cat).color} strokeOpacity=".5" /><circle cx={x} cy={y} r="4" fill="#F5F3FF" /><title>{m.name}</title></g>); })}
            <circle cx="220" cy="220" r="26" fill="#7657FF" /><text x="220" y="221" textAnchor="middle" dominantBaseline="middle" fontSize="12" fontWeight="700" fill="#F5F3FF">You</text>
          </svg>
          <p className="mt-2 text-center text-sm text-cloud/60">{explored.length} of {CATS.length} fields explored · {ms.length} majors saved</p></div>
        <div className="glass rounded-3xl p-6"><h2 className="mb-3 text-sm uppercase tracking-widest text-cloud/50">Assessment results</h2>
          {profile ? <><Radar axes={radarAxes(profile)} /><div className="mt-4 flex flex-wrap gap-2">{top.map((s) => <Link key={s.m.id} href={`/majors/${s.m.id}`} className="rounded-full border border-white/15 px-3 py-1 text-sm hover:bg-white/10">{s.m.name}</Link>)}</div><Link href="/results" className="mt-4 inline-block text-sm text-cyan hover:underline">Review full results →</Link></> :
            <div className="py-10 text-center text-cloud/60">You haven&rsquo;t taken the assessment yet.<br /><Link href="/discover" className="btn btn-primary mt-5">Discover My Path</Link></div>}</div>
      </div>
      <div className="mb-4 mt-12 flex items-center justify-between"><h2 className="text-2xl font-semibold">Saved majors</h2>{ms.length > 1 && <Link href="/compare" className="text-sm text-cyan hover:underline">Compare saved →</Link>}</div>
      {ms.length ? <div className="grid gap-3 sm:grid-cols-2">{ms.map((m) => <div key={m.id} className="glass flex items-center justify-between rounded-2xl p-4"><Link href={`/majors/${m.id}`}><div className="font-medium hover:text-cyan">{m.name}</div><div className="text-xs" style={{ color: catOf(m.cat).color }}>{catOf(m.cat).name}</div></Link><span className="flex gap-1.5"><CompareBtn id={m.id} /><SaveBtn id={m.id} /></span></div>)}</div>
        : <p className="glass rounded-3xl p-8 text-cloud/60">Nothing saved yet. Tap the bookmark on any major to keep it here. <Link href="/majors" className="text-cyan hover:underline">Browse majors</Link></p>}
      {(ms.length > 0 || profile || explored.length > 0) && <button onClick={() => { if (confirm("Clear all saved data on this device?")) reset(); }} className="mt-12 text-sm text-cloud/40 hover:text-cloud">Clear my data</button>}
    </div>
  );
}
