import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MAJORS, majorOf, catOf, related, VERBNAME, SUBNAME, WORKLOAD } from "@/lib/data";
import { Chip, Meter, SaveBtn, CompareBtn } from "@/components/ui";
import MajorCard from "@/components/MajorCard";
import Track from "@/components/Track";

export const generateStaticParams = () => MAJORS.map((m) => ({ slug: m.id }));
export const generateMetadata = ({ params }: { params: { slug: string } }): Metadata => ({ title: `${majorOf(params.slug)?.name ?? "Major"} — WhatNext?` });

export default function MajorPage({ params }: { params: { slug: string } }) {
  const m = majorOf(params.slug); if (!m) notFound();
  const c = catOf(m.cat);
  const skills = Array.from(new Set([...c.skills, ...[...m.subs].map((s) => SUBNAME[s])]));
  const Sec = ({ t, children }: { t: string; children: React.ReactNode }) => <section className="glass rounded-3xl p-7"><h2 className="mb-4 text-sm uppercase tracking-widest text-cloud/50">{t}</h2>{children}</section>;
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <Track cats={m.cats} />
      <Link href="/majors" className="text-sm text-cloud/50 hover:text-cloud">← All majors</Link>
      <div className="mt-4 flex flex-wrap items-center gap-2">{m.cats.map((k) => <Chip key={k} color={catOf(k).color}>{catOf(k).name}</Chip>)}</div>
      <h1 className="mt-4 text-4xl font-semibold md:text-6xl">{m.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-cloud/70">{m.desc}</p>
      <div className="mt-6 flex gap-3"><SaveBtn id={m.id} label /><CompareBtn id={m.id} label /></div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Sec t="What do students actually study?"><ul className="space-y-2">{m.courses.map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />{x}</li>)}</ul><p className="mt-4 text-sm text-cloud/50">Typical courses; exact programs differ by university.</p></Sec>
        <Sec t="Skills & interests that help"><div className="flex flex-wrap gap-2">{skills.map((s) => <Chip key={s} color={c.color}>{s}</Chip>)}</div><p className="mt-4 text-sm text-cloud/60">Often suits people who enjoy {[...m.verbs].map((v) => VERBNAME[v]).join(", ")}.</p></Sec>
        <Sec t="Focus"><div className="space-y-5"><Meter value={m.p} left="Theoretical" right="Practical" color={c.color} /><Meter value={m.a} left="Creative" right="Analytical" color={c.color} /></div></Sec>
        <Sec t="Difficulty & workload"><div className="text-2xl font-semibold">{WORKLOAD[m.w]}</div><p className="mt-2 text-sm text-cloud/60">Workload varies by university, program and person. Treat this as a rough guide, and talk to current students.</p></Sec>
        <Sec t="Possible career paths"><ul className="space-y-2">{m.careers.map((x) => <li key={x}>{x}</li>)}</ul></Sec>
        <Sec t="Further study"><p className="text-cloud/70">{c.further}</p></Sec>
      </div>
      <h2 className="mb-5 mt-14 text-2xl font-semibold">Related majors</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related(m, 4).map((x) => <MajorCard key={x.id} m={x} />)}</div>
    </div>
  );
}
