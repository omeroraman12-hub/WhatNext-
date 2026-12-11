import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Shell from "@/components/Shell";
export const metadata: Metadata = { title: "WhatNext? — Your future. Your possibilities.", description: "Discover the academic fields, university majors and career possibilities that match who you are." };
export const viewport: Viewport = { themeColor: "#090B18" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
