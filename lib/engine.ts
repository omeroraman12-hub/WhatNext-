import { MAJORS, catOf, DOMLABEL, DOMS, VERBNAME, SUBNAME, related, type Dom, type Major } from "./data";

/** Explainable, rule-based matching. Not a validated psychometric test. Swap `scoreMajor` for a smarter engine later. */
export type Profile = { subjects: string[]; verbs: string[]; a: number; p: number; dom: Record<Dom, number> };
export type Scored = { m: Major; score: number; parts: { dom: number; verbs: number; subs: number; style: number }; why: string[]; less: string[] };
const W = { dom: 0.3, verbs: 0.25, subs: 0.2, style: 0.25 };
const list = (xs: string[]) => xs.length > 1 ? xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1] : xs[0];

export function scoreMajor(m: Major, pf: Profile): Scored {
  const cat = catOf(m.cat);
  const doms = Object.keys(cat.dom) as Dom[];
  let dot = 0, norm = 0, top: Dom = doms[0], topv = -1;
  doms.forEach((d) => { const w = cat.dom[d] as number; const c = (pf.dom[d] / 5) * w; dot += c; norm += w; if (c > topv) { topv = c; top = d; } });
  const dom = norm ? dot / norm : 0;
  const vHit = [...m.verbs].filter((v) => pf.verbs.includes(v));
  const vMiss = [...m.verbs].filter((v) => !pf.verbs.includes(v));
  const verbs = pf.verbs.length ? vHit.length / m.verbs.length : 0.4;
  const sHit = [...m.subs].filter((s) => pf.subjects.includes(s));
  const sMiss = [...m.subs].filter((s) => !pf.subjects.includes(s));
  const subs = pf.subjects.length ? Math.min(1, sHit.length / Math.min(m.subs.length, 2)) : 0.4;
  const da = Math.abs(pf.a - m.a), dp = Math.abs(pf.p - m.p);
  const style = 1 - (da + dp) / 18;
  const score = Math.round((W.dom * dom + W.verbs * verbs + W.subs * subs + W.style * style) * 100);
  const why: string[] = [], less: string[] = [];
  if (dom > 0.5) why.push(`Your interest in ${DOMLABEL[top].toLowerCase()} lines up with the ${cat.name} field.`);
  if (vHit.length) why.push(`You enjoy ${list(vHit.map((v) => VERBNAME[v]))}, which this major emphasizes.`);
  if (sHit.length) why.push(`You like ${list(sHit.map((s) => SUBNAME[s]))}, which appear often in its curriculum.`);
  if (da <= 2) why.push(`Its ${m.a >= 6 ? "analytical" : m.a <= 4 ? "creative" : "balanced"} style is close to how you like to think.`);
  if (dp <= 2) why.push(`Its ${m.p >= 7 ? "hands-on, practical" : m.p <= 4 ? "theory-heavy" : "mixed theory and practice"} approach matches your preference.`);
  if (vMiss.length) less.push(`It also involves ${list(vMiss.map((v) => VERBNAME[v]))}, which you did not pick.`);
  if (sMiss.length && sMiss.length === m.subs.length) less.push(`Expect substantial ${list(sMiss.map((s) => SUBNAME[s]))}, which were not among your favorite subjects.`);
  if (da > 3) less.push(`It is ${m.a > pf.a ? "more analytical" : "more creative"} than you indicated.`);
  if (dp > 3) less.push(`It is ${m.p > pf.p ? "more hands-on" : "more theoretical"} than you indicated.`);
  if (dom < 0.4) less.push(`Your interest in ${DOMLABEL[top].toLowerCase()} is lower than is typical for this field.`);
  if (!why.length) why.push("It overlaps with your answers in smaller ways; treat it as an exploratory idea.");
  return { m, score, parts: { dom, verbs, subs, style }, why, less };
}
export const rankMajors = (pf: Profile) => MAJORS.map((m) => scoreMajor(m, pf)).sort((a, b) => b.score - a.score);
export function rankCats(sc: Scored[]) {
  const by: Record<string, number[]> = {};
  sc.forEach((s) => (by[s.m.cat] = [...(by[s.m.cat] || []), s.score]));
  return Object.entries(by).map(([id, v]) => ({ id, score: Math.round(v.slice(0, 3).reduce((a, b) => a + b, 0) / Math.min(3, v.length)) })).sort((a, b) => b.score - a.score);
}
export const radarAxes = (pf: Profile) => [
  ...DOMS.map((d) => ({ label: d.label, value: pf.dom[d.id] })),
  { label: "Analytical", value: pf.a / 2 }, { label: "Hands-on", value: pf.p / 2 },
];
export { related };
