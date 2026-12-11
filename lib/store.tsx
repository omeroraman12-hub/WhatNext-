"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Profile } from "./engine";
type S = { saved: string[]; explored: string[]; compare: string[]; profile: Profile | null };
type Store = S & { ready: boolean; toggleSave: (id: string) => void; toggleCompare: (id: string) => void; explore: (cat: string) => void; setProfile: (p: Profile) => void; reset: () => void };
const init: S = { saved: [], explored: [], compare: [], profile: null };
const Ctx = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<S>(init);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const r = localStorage.getItem("whatnext:v1"); if (r) setS({ ...init, ...JSON.parse(r) }); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("whatnext:v1", JSON.stringify(s)); } catch {} }, [s, ready]);
  const tog = (k: "saved" | "compare", id: string, max = 99) => setS((p) => ({ ...p, [k]: p[k].includes(id) ? p[k].filter((x) => x !== id) : [...p[k], id].slice(-max) }));
  const v: Store = {
    ...s, ready, toggleSave: (id) => tog("saved", id), toggleCompare: (id) => tog("compare", id, 4),
    explore: (c) => setS((p) => (p.explored.includes(c) ? p : { ...p, explored: [...p.explored, c] })),
    setProfile: (profile) => setS((p) => ({ ...p, profile })), reset: () => setS(init),
  };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx)!;
