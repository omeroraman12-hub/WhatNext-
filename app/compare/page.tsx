"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { useStore } from "@/lib/store";
import { MAJORS, majorOf, catOf, related, WORKLOAD } from "@/lib/data";
import { Meter } from "@/components/ui";

export default function Compare() {
  const { compare, toggleCompare, saved } = useStore();
  const ms = compare.map(majorOf).filter(Boolean) as NonNullable<ReturnType<typeof majorOf>>[];
  const addable = MAJORS.filter((m) => !compare.includes(m.id));
  const rows: [string, (m: (typeof ms)[0]) => React.ReactNode][] = [
    ["Field", (m) => catOf(m.cat).name], ["Academic focus", (m) => m.desc],
    ["Typical courses", (m) => <ul className="space-y-1">{m.courses.map((c) => <li key={c}>• {c}</li>)}</ul>],
    ["Required skills", (m) => catOf(m.cat).skills.join(", ")],
    ["Theory vs practice", (m) => <Meter value={m.p} left="Theory" right="Practice" color={catOf(m.cat).color} />],
    ["Creative vs analytical", (m) => <Meter value={m.a} left="Creative" right="Analytical" color={catOf(m.cat).color} />],
    ["Workload", (m) => WORKLOAD[m.w]], ["Career possibilities", (m) => <ul className="space-y-1">{m.careers.map((c) => <li key={c}>• {c}</li>)}</ul>],
    ["Related disciplines", (m) => related(m, 3).map((r) => r.name).join(", ")],
  ];
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">Compare <span className="grad-text">majors</span></h1>
      <p className="mt-4 text-cloud/65">Add up to four majors and see how they differ.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <select className="field text-sm" value="" onChange={(e) => e.target.value && toggleCompare(e.target.value)} aria-label="Add a major"><option value="">+ Add a major</option>{addable.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
        {saved.length > 0 && <button className="btn btn-ghost !py-2" onClick={() => saved.filter((s) => !compare.includes(s)).slice(0, 4 - compare.length).forEach(toggleCompare)}>Add from saved</button>}
      </div>
      {ms.length < 2 ? <p className="glass mt-10 rounded-3xl p-8 text-cloud/60">Pick at least two majors to compare. You can also use the Compare button on any major card.</p> : (
        <div className="mt-10 overflow-x-auto"><table className="w-full min-w-[640px] border-separate border-spacing-x-3 border-spacing-y-3 text-left text-sm">
          <thead><tr><th className="w-36" />{ms.map((m) => <th key={m.id} className="glass rounded-2xl p-4 align-top"><div className="flex justify-between gap-2"><Link href={`/majors/${m.id}`} className="text-base font-semibold hover:text-cyan">{m.name}</Link><button onClick={() => toggleCompare(m.id)} aria-label={`Remove ${m.name}`}><X size={16} /></button></div></th>)}</tr></thead>
          <tbody>{rows.map(([l, f]) => <tr key={l}><th className="align-top text-xs font-medium uppercase tracking-widest text-cloud/50">{l}</th>{ms.map((m) => <td key={m.id} className="rounded-2xl bg-white/[.03] p-4 align-top text-cloud/75">{f(m)}</td>)}</tr>)}</tbody></table></div>)}
    </div>
  );
}
