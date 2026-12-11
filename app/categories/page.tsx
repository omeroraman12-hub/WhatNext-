"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CATS, MAJORS, catOf } from "@/lib/data";
import { CatArt, Chip, Icon, Tilt } from "@/components/ui";
import { useStore } from "@/lib/store";

const GRP = [["all", "All fields"], ["stem", "Science & technology"], ["people", "People & society"], ["creative", "Creative"]];
export default function Categories() {
  const [q, setQ] = useState(""); const [g, setG] = useState("all"); const [sel, setSel] = useState<string | null>(null);
  const { explore, explored } = useStore(); const panel = useRef<HTMLDivElement>(null);
  const list = useMemo(() => CATS.filter((c) => (g === "all" || c.grp === g) && (!q || (c.name + c.blurb + MAJORS.filter((m) => m.cats.includes(c.id)).map((m) => m.name).join(" ")).toLowerCase().includes(q.toLowerCase()))), [q, g]);
  useEffect(() => { if (sel) { explore(sel); panel.current?.scrollIntoView({ behavior: "smooth", block: "center" }); } }, [sel]); // eslint-disable-line
  const c = sel ? catOf(sel) : null;
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">Academic <span className="grad-text">fields</span></h1>
      <p className="mt-4 max-w-xl text-cloud/65">Ten big areas of study. Open one to see its majors and how it connects to other fields.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <label className="relative"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cloud/40" /><input className="field pl-10" placeholder="Search fields or majors" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search fields" /></label>
        {GRP.map(([id, l]) => <button key={id} onClick={() => setG(id)} aria-pressed={g === id} className={`rounded-full border px-4 py-2 text-sm ${g === id ? "border-violet bg-violet/25" : "border-white/15 text-cloud/70 hover:bg-white/10"}`}>{l}</button>)}
      </div>
      <AnimatePresence>
        {c && (
          <motion.div ref={panel} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="glass relative mt-8 rounded-3xl p-7" style={{ boxShadow: `0 0 60px -20px ${c.color}` }}>
              <button onClick={() => setSel(null)} aria-label="Close" className="absolute right-5 top-5 text-cloud/60 hover:text-cloud"><X /></button>
              <div className="flex items-center gap-3" style={{ color: c.color }}><Icon n={c.icon} /><h2 className="text-2xl font-semibold text-cloud">{c.name}</h2></div>
              <p className="mt-3 max-w-2xl text-cloud/70">{c.blurb}</p>
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div><h3 className="mb-3 text-sm uppercase tracking-widest text-cloud/50">Related majors</h3><div className="flex flex-wrap gap-2">{MAJORS.filter((m) => m.cats.includes(c.id)).map((m) => <Link key={m.id} href={`/majors/${m.id}`} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm hover:bg-white/10">{m.name}</Link>)}</div></div>
                <div><h3 className="mb-3 text-sm uppercase tracking-widest text-cloud/50">Connected fields</h3><div className="flex flex-wrap gap-2">{c.links.map((l) => <button key={l} onClick={() => setSel(l)} className="rounded-full px-3.5 py-1.5 text-sm" style={{ background: catOf(l).color + "26", color: catOf(l).color }}>{catOf(l).name}</button>)}</div>
                  <h3 className="mb-2 mt-6 text-sm uppercase tracking-widest text-cloud/50">Useful skills</h3><p className="text-sm text-cloud/65">{c.skills.join(" · ")}</p></div>
              </div>
            </div>
          </motion.div>)}
      </AnimatePresence>
      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((k) => (
            <motion.div layout key={k.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
              <Tilt className="glass overflow-hidden rounded-3xl"><button onClick={() => setSel(k.id)} className="block w-full text-left" aria-label={`Open ${k.name}`}>
                <CatArt color={k.color} seed={CATS.indexOf(k) + 1} className="h-28 w-full" />
                <div className="p-5"><div className="flex items-center justify-between"><span className="flex items-center gap-2 font-semibold" style={{ color: k.color }}><Icon n={k.icon} size={18} /><span className="text-cloud">{k.name}</span></span>{explored.includes(k.id) && <Chip color={k.color}>Explored</Chip>}</div>
                  <p className="mt-2 text-sm text-cloud/60">{k.blurb}</p><p className="mt-3 text-xs text-cloud/40">{MAJORS.filter((m) => m.cats.includes(k.id)).length} majors</p></div></button></Tilt>
            </motion.div>))}
        </AnimatePresence>
      </motion.div>
      {!list.length && <p className="mt-10 text-cloud/60">No fields match your search.</p>}
    </div>
  );
}
