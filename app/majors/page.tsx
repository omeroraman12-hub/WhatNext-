"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { CATS, MAJORS } from "@/lib/data";
import MajorCard from "@/components/MajorCard";

export default function Majors() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("all"); const [focus, setFocus] = useState("all"); const [load, setLoad] = useState("all"); const [sort, setSort] = useState("az");
  const list = useMemo(() => MAJORS.filter((m) =>
    (cat === "all" || m.cats.includes(cat)) &&
    (focus === "all" || (focus === "theory" ? m.p <= 4 : focus === "mixed" ? m.p > 4 && m.p <= 7 : m.p > 7)) &&
    (load === "all" || (load === "mod" ? m.w <= 3 : m.w >= 4)) &&
    (!q || (m.name + " " + m.desc + " " + m.careers.join(" ") + " " + m.courses.join(" ")).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => sort === "az" ? a.name.localeCompare(b.name) : sort === "prac" ? b.p - a.p : a.p - b.p), [q, cat, focus, load, sort]);
  const sel = "field text-sm";
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">Major <span className="grad-text">explorer</span></h1>
      <p className="mt-4 max-w-xl text-cloud/65">{MAJORS.length} majors. Search by name, course or career, then filter by field, focus and workload.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <label className="relative"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cloud/40" /><input className="field pl-10" placeholder="Search majors, courses, careers" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search majors" /></label>
        <select className={sel} value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Field"><option value="all">All fields</option>{CATS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <select className={sel} value={focus} onChange={(e) => setFocus(e.target.value)} aria-label="Focus"><option value="all">Any focus</option><option value="theory">Mostly theoretical</option><option value="mixed">Mixed</option><option value="prac">Mostly practical</option></select>
        <select className={sel} value={load} onChange={(e) => setLoad(e.target.value)} aria-label="Workload"><option value="all">Any workload</option><option value="mod">Moderate</option><option value="heavy">Demanding</option></select>
        <select className={sel} value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort"><option value="az">A–Z</option><option value="prac">Most practical</option><option value="theo">Most theoretical</option></select>
      </div>
      <p className="mt-4 text-sm text-cloud/50" aria-live="polite">{list.length} result{list.length === 1 ? "" : "s"}</p>
      <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>{list.map((m) => <motion.div layout key={m.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}><MajorCard m={m} /></motion.div>)}</AnimatePresence>
      </motion.div>
      {!list.length && <p className="mt-10 text-cloud/60">No majors match these filters. Try clearing some.</p>}
    </div>
  );
}
