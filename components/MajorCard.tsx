"use client";
import Link from "next/link";
import { Tilt, SaveBtn, CompareBtn, Meter, Chip } from "./ui";
import { catOf, WORKLOAD, type Major } from "@/lib/data";
export default function MajorCard({ m, badge }: { m: Major; badge?: string }) {
  const c = catOf(m.cat);
  return (
    <Tilt className="glass flex h-full flex-col rounded-3xl p-5">
      <div className="flex items-start justify-between gap-2"><Chip color={c.color}>{c.name}</Chip>{badge && <span className="text-sm font-semibold text-cyan">{badge}</span>}</div>
      <Link href={`/majors/${m.id}`} className="mt-3 text-lg font-semibold leading-snug after:absolute after:inset-0 after:rounded-3xl after:content-[''] hover:text-cyan">{m.name}</Link>
      <p className="mt-2 flex-1 text-sm text-cloud/60">{m.desc}</p>
      <div className="mt-4"><Meter value={m.p} left="Theoretical" right="Practical" color={c.color} /></div>
      <div className="relative z-10 mt-4 flex items-center justify-between"><span className="text-xs text-cloud/50">Workload: {WORKLOAD[m.w]}</span><span className="flex gap-1.5"><CompareBtn id={m.id} /><SaveBtn id={m.id} /></span></div>
    </Tilt>
  );
}
