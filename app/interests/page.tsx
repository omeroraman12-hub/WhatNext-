"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { CATS, MAJORS, VERBS } from "@/lib/data";
import { Icon, Tilt } from "@/components/ui";

export default function Interests() {
  const [v, setV] = useState("s");
  const cur = VERBS.find((x) => x.id === v)!;
  const majors = MAJORS.filter((m) => m.verbs.includes(v));
  const groups = CATS.map((c) => ({ c, ms: majors.filter((m) => m.cat === c.id) })).filter((g) => g.ms.length);
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">Start from what you <span className="grad-text">enjoy</span></h1>
      <p className="mt-4 max-w-xl text-cloud/65">Not sure which field? Begin with what you like doing. One interest can lead to many disciplines.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {VERBS.map((x) => (
          <Tilt key={x.id} className="rounded-3xl"><button onClick={() => setV(x.id)} aria-pressed={v === x.id} className={`w-full rounded-3xl p-6 text-left transition ${v === x.id ? "border border-violet bg-violet/20 shadow-[0_0_40px_-10px_#7657FF]" : "glass"}`}>
            <Icon n={x.icon} className="text-cyan" size={26} /><div className="mt-4 text-lg font-semibold">{x.label}</div><p className="mt-1 text-sm text-cloud/60">{x.blurb}</p></button></Tilt>))}
      </div>
      <motion.div key={v} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-14">
        <h2 className="text-2xl font-semibold">{cur.label}: {majors.length} majors across {groups.length} fields</h2>
        <div className="mt-6 space-y-6">
          {groups.map(({ c, ms }) => (
            <div key={c.id} className="glass rounded-3xl p-5"><div className="mb-3 flex items-center gap-2 text-sm font-semibold" style={{ color: c.color }}><Icon n={c.icon} size={16} />{c.name}</div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{ms.map((m) => <Link key={m.id} href={`/majors/${m.id}`} className="rounded-2xl border border-white/10 p-4 transition hover:border-white/30 hover:bg-white/5"><div className="font-medium">{m.name}</div><div className="mt-1 text-xs text-cloud/50">Fits because it involves {cur.why}.</div></Link>)}</div></div>))}
        </div>
      </motion.div>
    </div>
  );
}
