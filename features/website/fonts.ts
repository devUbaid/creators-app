import { DM_Sans, Figtree, Urbanist } from "next/font/google";

// Only the 3g preview uses these, so they are loaded here (this route) and not in the root layout.
// Geist is the app font and already comes from the root layout.
export const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
export const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
export const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], display: "swap" });

export const previewFontClasses = `${figtree.variable} ${dmSans.variable} ${urbanist.variable}`;
