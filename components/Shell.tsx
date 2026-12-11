"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { StoreProvider, useStore } from "@/lib/store";
import Ambient from "./Ambient";
import { Logo } from "./ui";

const LINKS = [["/discover", "Discover"], ["/categories", "Fields"], ["/interests", "Interests"], ["/majors", "Majors"], ["/compare", "Compare"], ["/my-path", "My Path"]];
function Nav() {
  const path = usePathname(); const [open, setOpen] = useState(false); const { saved } = useStore();
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <Link href="/" aria-label="WhatNext? home" onClick={() => setOpen(false)}><Logo size={20} /></Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map(([h, l]) => (
            <Link key={h} href={h} className="relative rounded-full px-3.5 py-1.5 text-sm text-cloud/70 transition hover:text-cloud">
              {path.startsWith(h) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{l}{h === "/my-path" && saved.length > 0 && <b className="ml-1.5 rounded-full bg-violet px-1.5 text-[10px]">{saved.length}</b>}</span>
            </Link>))}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass mx-3 mt-2 rounded-3xl p-3 md:hidden" aria-label="Mobile">
            {LINKS.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)} className={`block rounded-2xl px-4 py-3 ${path.startsWith(h) ? "bg-white/10" : ""}`}>{l}</Link>)}
          </motion.nav>)}
      </AnimatePresence>
    </header>
  );
}
function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:justify-between">
        <div className="max-w-sm"><Logo size={26} /><p className="mt-3 text-sm text-cloud/60">Discover what you love. Explore what you can become.</p>
          <p className="mt-4 text-xs text-cloud/40">WhatNext? offers exploratory guidance, not a definitive career assessment. Talk to teachers, counselors and people in the field before deciding.</p></div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm text-cloud/70">{LINKS.map(([h, l]) => <Link key={h} href={h} className="hover:text-cloud">{l}</Link>)}</div>
      </div>
    </footer>
  );
}
export default function Shell({ children }: { children: ReactNode }) {
  return <StoreProvider><MotionConfig reducedMotion="user"><Ambient /><Nav /><div className="min-h-screen">{children}</div><Footer /></MotionConfig></StoreProvider>;
}
