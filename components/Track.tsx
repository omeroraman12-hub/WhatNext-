"use client";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
export default function Track({ cats }: { cats: string[] }) {
  const { explore } = useStore();
  useEffect(() => { cats.forEach(explore); }, []); // eslint-disable-line
  return null;
}
