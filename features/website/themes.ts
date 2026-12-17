import type { SiteColor, SiteFont } from "@/store/sessionStore";

export const SITE_COLORS: ReadonlyArray<{ id: SiteColor; label: string; cssVar: string }> = [
  { id: "purple", label: "Purple", cssVar: "var(--color-theme-purple)" },
  { id: "charcoal", label: "Charcoal", cssVar: "var(--color-theme-charcoal)" },
  { id: "orange", label: "Orange", cssVar: "var(--color-theme-orange)" },
  { id: "red", label: "Red", cssVar: "var(--color-theme-red)" },
];

export const SITE_FONTS: ReadonlyArray<{ id: SiteFont; label: string; cssVar: string }> = [
  { id: "geist", label: "Geist", cssVar: "var(--font-geist)" },
  { id: "figtree", label: "Figtree", cssVar: "var(--font-figtree)" },
  { id: "dm-sans", label: "DM Sans", cssVar: "var(--font-dm-sans)" },
  { id: "urbanist", label: "Urbanist", cssVar: "var(--font-urbanist)" },
];
