"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
export default function Template({ children }: { children: ReactNode }) {
  return <motion.main initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.main>;
}
