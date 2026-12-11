"use client";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { DOMS, SUBJECTS, VERBS, type Dom } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/ui";
import type { Profile } from "@/lib/engine";

const ENV: { id: string; label: string; dom: Dom }[] = [
  { id: "lab", label: "A lab or research centre", dom: "sci" }, { id: "office", label: "A tech office or startup", dom: "tech" },
  { id: "studio", label: "A studio or workshop", dom: "design" }, { id: "clinic", label: "A hospital or clinic", dom: "health" },
  { id: "field", label: "Outdoors, in the field", dom: "sci" }, { id: "public", label: "Among people, in public life", dom: "social" },
  { id: "corp", label: "A company or trading floor", dom: "biz" },
];
const CHAL = [
  { id: "logic", label: "Logic puzzles & hard problems", verb: "s" }, { id: "make", label: "Building something that works", verb: "b" },
  { id: "unknown", label: "Questions nobody has answered yet", verb: "d" }, { id: "invent", label: "Inventing something new", verb: "c" },
  { id: "people", label: "Understanding and supporting people", verb: "h" }, { id: "decide", label: "Making decisions for a group", verb: "l" },
];
const STEPS = [
  { t: "Which school subjects do you enjoy?", s: "Pick all that apply." },
  { t: "What do you love doing?", s: "Choose the ones that sound like you." },
  { t: "How do you like to think and learn?", s: "Slide to where you feel most at home." },
  { t: "How curious are you about these areas?", s: "0 = not at all, 5 = fascinated." },
  { t: "Where and on what would you like to work?", s: "Choose environments and challenges that appeal to you." },
];
function Choice({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <motion.button type="button" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={onClick} aria-pressed={on}
      className={`relative rounded-2xl border p-4 text-left text-sm transition ${on ? "border-violet bg-violet/20 shadow-[0_0_30px_-8px_#7657FF]" : "glass hover:border-white/25"}`}>
      {children}{on && <Check size={16} className="absolute right-3 top-3 text-cyan" />}
    </motion.button>
  );
}
const toggle = (a: string[], v: string) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);

export default function Discover() {
  const r = useRouter(); const { setProfile } = useStore();
  const [step, setStep] = useState(0); const [dir, setDir] = useState(1);
  const [subj, setSubj] = useState<string[]>([]); const [verbs, setVerbs] = useState<string[]>([]);
  const [a, setA] = useState(5); const [p, setP] = useState(5);
  const [dom, setDom] = useState<Record<Dom, number>>({ tech: 2, sci: 2, design: 2, biz: 2, health: 2, social: 2 });
  const [env, setEnv] = useState<string[]>([]); const [chal, setChal] = useState<string[]>([]);
  const ok = step === 0 ? subj.length > 0 : step === 1 ? verbs.length > 0 : true;
  const go = (d: number) => { setDir(d); setStep((s) => s + d); };
  const finish = () => {
    const bonus = { ...dom };
    env.forEach((e) => { const d = ENV.find((x) => x.id === e)!.dom; bonus[d] = Math.min(5, bonus[d] + 1); });
    const vs = Array.from(new Set([...verbs, ...chal.map((c) => CHAL.find((x) => x.id === c)!.verb)]));
    const pf: Profile = { subjects: subj, verbs: vs, a, p, dom: bonus };
    setProfile(pf); r.push("/results");
  };
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-32">
      <div className="mb-8" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
        <div className="mb-2 flex justify-between text-xs text-cloud/50"><span>Step {step + 1} of {STEPS.length}</span><span>Takes about 5 minutes</span></div>
        <div className="h-1.5 rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-gradient-to-r from-cyan to-violet" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} /></div>
      </div>
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div key={step} custom={dir} initial={{ opacity: 0, x: 40 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 * dir }} transition={{ duration: 0.3 }}>
          <h1 className="text-3xl font-semibold md:text-4xl">{STEPS[step].t}</h1>
          <p className="mt-2 text-cloud/60">{STEPS[step].s}</p>
          <div className="mt-8">
            {step === 0 && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{SUBJECTS.map((s) => <Choice key={s.id} on={subj.includes(s.id)} onClick={() => setSubj(toggle(subj, s.id))}><span className="font-medium">{s.label}</span></Choice>)}</div>}
            {step === 1 && <div className="grid gap-3 sm:grid-cols-2">{VERBS.map((v) => <Choice key={v.id} on={verbs.includes(v.id)} onClick={() => setVerbs(toggle(verbs, v.id))}><Icon n={v.icon} className="mb-2 text-cyan" size={22} /><div className="font-semibold">{v.label.replace("I Like ", "")}</div><div className="mt-1 text-cloud/60">{v.blurb}</div></Choice>)}</div>}
            {step === 2 && (
              <div className="space-y-8">
                {([["Creative", "Analytical", a, setA], ["Theoretical", "Practical", p, setP]] as const).map(([l, rt, v, set]) => (
                  <div key={l} className="glass rounded-3xl p-6"><input type="range" min={1} max={10} value={v} onChange={(e) => set(+e.target.value)} aria-label={`${l} to ${rt}`} /><div className="mt-2 flex justify-between text-sm"><span className={v <= 4 ? "text-cyan" : "text-cloud/50"}>{l}</span><span className={v >= 7 ? "text-cyan" : "text-cloud/50"}>{rt}</span></div></div>))}
              </div>)}
            {step === 3 && <div className="space-y-3">{DOMS.map((d) => (<div key={d.id} className="glass flex items-center gap-4 rounded-2xl p-4"><span className="w-32 text-sm">{d.label}</span><input type="range" min={0} max={5} value={dom[d.id]} onChange={(e) => setDom({ ...dom, [d.id]: +e.target.value })} aria-label={d.label} /><span className="w-4 text-right text-cyan">{dom[d.id]}</span></div>))}</div>}
            {step === 4 && (<><h2 className="mb-3 text-sm uppercase tracking-widest text-cloud/50">Environments</h2><div className="grid gap-3 sm:grid-cols-2">{ENV.map((e) => <Choice key={e.id} on={env.includes(e.id)} onClick={() => setEnv(toggle(env, e.id))}>{e.label}</Choice>)}</div>
              <h2 className="mb-3 mt-8 text-sm uppercase tracking-widest text-cloud/50">Challenges</h2><div className="grid gap-3 sm:grid-cols-2">{CHAL.map((e) => <Choice key={e.id} on={chal.includes(e.id)} onClick={() => setChal(toggle(chal, e.id))}>{e.label}</Choice>)}</div></>)}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-10 flex justify-between">
        <button className="btn btn-ghost" onClick={() => go(-1)} disabled={step === 0}><ArrowLeft size={16} />Back</button>
        {step < STEPS.length - 1 ? <button className="btn btn-primary" onClick={() => go(1)} disabled={!ok}>Next <ArrowRight size={16} /></button> : <button className="btn btn-primary" onClick={finish}>See my results <ArrowRight size={16} /></button>}
      </div>
    </div>
  );
}
