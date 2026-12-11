"use client";
import Link from "next/link";
import { ArrowRight, Compass, Layers, Scale, Bookmark } from "lucide-react";
import Hero3D from "@/components/Hero3D";
import MajorCard from "@/components/MajorCard";
import { Magnetic, Reveal, Tilt, CountUp, CatArt, Icon } from "@/components/ui";
import { CATS, MAJORS, VERBS, majorOf } from "@/lib/data";

const STEPS = [
  { i: Compass, t: "Discover yourself", d: "A short, visual assessment about how you like to think, work and learn." },
  { i: Layers, t: "Explore fields", d: "Browse ten academic fields and six interest paths that connect to each other." },
  { i: Scale, t: "Compare majors", d: "Put majors side by side: courses, skills, theory vs practice, careers." },
  { i: Bookmark, t: "Build your path", d: "Save what excites you and watch your exploration map grow." },
];
const POPULAR = ["computer-science", "medicine", "psychology", "architecture", "economics", "mechatronics-engineering", "law", "artificial-intelligence"];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-24">
        <div className="absolute inset-0 opacity-60 md:left-[28%] md:opacity-100"><Hero3D /></div>
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <Reveal><p className="mb-5 inline-block rounded-full border border-white/15 px-4 py-1.5 text-xs uppercase tracking-[.2em] text-cyan">Your future. Your possibilities.</p></Reveal>
          <Reveal delay={0.1}><h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">Your future isn&rsquo;t a <span className="grad-text">single path.</span></h1></Reveal>
          <Reveal delay={0.2}><p className="mt-6 max-w-xl text-lg text-cloud/70">Discover the academic fields, university majors, and career possibilities that match who you are.</p></Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic><Link href="/discover" className="btn btn-primary">Discover My Path <ArrowRight size={18} /></Link></Magnetic>
              <Magnetic><Link href="/majors" className="btn btn-ghost">Explore Majors</Link></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal><h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">Choosing a major shouldn&rsquo;t feel like a <span className="grad-text">guess.</span></h2></Reveal>
        <Reveal delay={0.1}><p className="mt-5 max-w-2xl text-cloud/65">WhatNext? helps you understand your interests, see what each field really involves, and compare options with clear, explainable reasoning. It&rsquo;s a place to explore, not a verdict.</p></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[[CATS.length, "academic fields"], [MAJORS.length, "university majors"], [VERBS.length, "interest paths"]].map(([n, l]) => (
            <Reveal key={l as string}><div className="glass rounded-3xl p-6"><div className="grad-text text-5xl font-semibold"><CountUp to={n as number} /></div><div className="mt-1 text-sm text-cloud/60">{l}</div></div></Reveal>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal><h2 className="text-3xl font-semibold md:text-4xl">How it works</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08}><Tilt className="glass h-full rounded-3xl p-6"><s.i className="text-cyan" /><div className="mt-5 text-xs text-cloud/40">0{i + 1}</div><h3 className="mt-1 font-semibold">{s.t}</h3><p className="mt-2 text-sm text-cloud/60">{s.d}</p></Tilt></Reveal>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between"><Reveal><h2 className="text-3xl font-semibold md:text-4xl">Explore academic fields</h2></Reveal><Link href="/categories" className="text-sm text-cyan hover:underline">See all 10 →</Link></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATS.slice(0, 6).map((c, i) => (
            <Reveal key={c.id} delay={i * 0.05}>
              <Link href="/categories"><Tilt className="glass overflow-hidden rounded-3xl"><CatArt color={c.color} seed={i + 1} className="h-28 w-full" />
                <div className="p-5"><div className="flex items-center gap-2" style={{ color: c.color }}><Icon n={c.icon} size={18} /><span className="font-semibold text-cloud">{c.name}</span></div><p className="mt-2 text-sm text-cloud/60">{c.blurb}</p></div></Tilt></Link>
            </Reveal>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between"><Reveal><h2 className="text-3xl font-semibold md:text-4xl">Popular majors</h2></Reveal><Link href="/majors" className="text-sm text-cyan hover:underline">Browse all →</Link></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{POPULAR.map((id) => <Reveal key={id}><MajorCard m={majorOf(id)!} /></Reveal>)}</div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal><h2 className="text-3xl font-semibold md:text-4xl">Why your interests matter</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[["Interest fuels persistence", "Degrees are long. Subjects you genuinely enjoy make the hard semesters easier to get through."],
            ["A major is not a job title", "Most majors lead to many careers, and many careers accept several majors. Think in possibilities."],
            ["Informed beats rushed", "Knowing what you would actually study, day to day, helps you choose with open eyes."]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}><div className="glass h-full rounded-3xl p-7"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-3 text-sm text-cloud/60">{d}</p></div></Reveal>))}
        </div>
      </section>

      <section className="px-6 pb-28">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 p-10 text-center md:p-16" style={{ background: "radial-gradient(600px circle at 50% 0%,rgba(118,87,255,.35),transparent 70%),rgba(255,255,255,.03)" }}>
            <h2 className="text-3xl font-semibold md:text-5xl">What&rsquo;s <span className="grad-text">next</span> for you?</h2>
            <p className="mx-auto mt-4 max-w-lg text-cloud/65">Five minutes. No sign-up. Your answers stay on your device.</p>
            <div className="mt-8"><Magnetic><Link href="/discover" className="btn btn-primary">Discover My Path <ArrowRight size={18} /></Link></Magnetic></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
