import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { navy: "var(--navy)", paper: "var(--paper)", copper: "var(--copper)" } } },
  plugins: [],
} satisfies Config;
