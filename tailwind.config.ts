import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { navy: "#090B18", violet: "#7657FF", cyan: "#21D4FD", soft: "#C084FC", cloud: "#F5F3FF" } } },
  plugins: [],
} satisfies Config;
