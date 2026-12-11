"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useStore } from "@/lib/store";
import { rankMajors, rankCats, radarAxes } from "@/lib/engine";
import { catOf, related } from "@/lib/data";
import { Radar, Icon, Tilt, SaveBtn, CompareBtn, Chip } from "@/components/ui";

export default function Results() {
  const { profile, ready } = useStore(); const [open, setOpen] = useState<string | null>(null);
  const data = useMemo(() => { if (!profile) return null; const sc = rankMajors(profile); const cats = rankCats(sc).slice(0, 3);
    const topIds = cats.map((c) => c.id); return { sc, cats, top: sc.slice(0, 8), unexpected: sc.filter((s) => !topIds.includes(s.m.cat)).slice(0, 4) }; }, [profile]);
  if (!ready) return null;
  if (!profile || !data) return (
    <div className="mx-auto max-w-xl px-6 pt-40 text-center"><h1 className="text-3xl font-semibold">No results yet</h1><p className="mt-3 text-cloud/60">Take the short assessment and your personalized suggestions will appear here.</p><Link href="/discover" className="btn btn-primary mt-8">Discover My Path</Link></div>);
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">Your <span className="grad-text">results</span></h1>
      <p className="mt-4 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-cloud/70">These are exploratory suggestions based only on your answers and a simple, transparent matching method. They are not a scientific or definitive career assessment. Use them to start conversations and research.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <div className="glass rounded-3xl p-6 lg:col-span-2"><h2 className="mb-2 text-sm uppercase tracking-widest text-cloud/50">Your interest profile</h2><Radar axes={radarAxes(profile)} /></div>
        <div className="lg:col-span-3"><h2 className="mb-3 text-sm uppercase tracking-widest text-cloud/50">Recommended fields</h2>
          <div className="grid gap-4 sm:grid-cols-3">{data.cats.map((k, i) => { const c = catOf(k.id); return (
            <Tilt key={k.id} className="glass rounded-3xl p-5"><Icon n={c.icon} style={{ color: c.color }} /><div className="mt-3 font-semibold">{c.name}</div>
              <div className="mt-3 h-1.5 rounded-full bg-white/10"><motion.div className="h-full rounded-full" style={{ background: c.color }} initial={{ width: 0 }} animate={{ width: `${k.score}%` }} transition={{ duration: 1, delay: 0.2 + i * 0.1 }} /></div>
              <div className="mt-2 text-xs text-cloud/50">Match strength {k.score}</div></Tilt>); })}</div>
          <p className="mt-3 text-xs text-cloud/40">Scores are relative rankings from your answers, not probabilities.</p></div>
      </div>
      <h2 className="mb-4 mt-14 text-2xl font-semibold">Suggested majors, and why</h2>
      <div className="space-y-3">
        {data.top.map((s, i) => { const c = catOf(s.m.cat), isOpen = open === s.m.id; return (
          <motion.div key={s.m.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass rounded-3xl">
            <button onClick={() => setOpen(isOpen ? null : s.m.id)} aria-expanded={isOpen} className="flex w-full items-center gap-4 p-5 text-left">
              <span className="w-10 text-2xl font-semibold" style={{ color: c.color }}>{s.score}</span>
              <span className="flex-1"><span className="block font-semibold">{s.m.name}</span><span className="text-xs text-cloud/50">{c.name}</span></span>
              <ChevronDown className={`transition ${isOpen ? "rotate-180" : ""}`} /></button>
            <AnimatePresence initial={false}>{isOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="grid gap-6 border-t border-white/10 p-5 md:grid-cols-3">
                  <div><h3 className="mb-2 text-sm font-semibold text-cyan">Why it was suggested</h3><ul className="space-y-2 text-sm text-cloud/70">{s.why.map((w) => <li key={w}>• {w}</li>)}</ul></div>
                  <div><h3 className="mb-2 text-sm font-semibold text-soft">Possible mismatches</h3>{s.less.length ? <ul className="space-y-2 text-sm text-cloud/70">{s.less.map((w) => <li key={w}>• {w}</li>)}</ul> : <p className="text-sm text-cloud/50">Nothing major stood out.</p>}</div>
                  <div><h3 className="mb-2 text-sm font-semibold">Related alternatives</h3><div className="flex flex-wrap gap-2">{related(s.m, 3).map((r) => <Link key={r.id} href={`/majors/${r.id}`} className="rounded-full border border-white/15 px-3 py-1 text-xs hover:bg-white/10">{r.name}</Link>)}</div>
                    <div className="mt-4 flex items-center gap-2"><SaveBtn id={s.m.id} label /><CompareBtn id={s.m.id} label /><Link href={`/majors/${s.m.id}`} className="text-xs text-cyan hover:underline">Details →</Link></div></div>
                </div></motion.div>)}</AnimatePresence>
          </motion.div>); })}
      </div>
      <h2 className="mb-2 mt-14 text-2xl font-semibold">Worth a look: fields you may not have considered</h2>
      <p className="mb-5 text-sm text-cloud/60">Strong secondary matches outside your top fields.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{data.unexpected.map((s) => <Link key={s.m.id} href={`/majors/${s.m.id}`} className="glass rounded-3xl p-5 transition hover:border-white/30"><Chip color={catOf(s.m.cat).color}>{catOf(s.m.cat).name}</Chip><div className="mt-3 font-semibold">{s.m.name}</div><p className="mt-1 text-xs text-cloud/50">{s.why[0]}</p></Link>)}</div>
      <div className="mt-12 flex gap-3"><Link href="/discover" className="btn btn-ghost">Retake assessment</Link><Link href="/my-path" className="btn btn-primary">Go to My Path</Link></div>
    </div>
  );
}
