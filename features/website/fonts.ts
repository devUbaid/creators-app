import { DM_Sans, Figtree, Urbanist } from "next/font/google";

export const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
export const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
export const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], display: "swap" });

export const previewFontClasses = `${figtree.variable} ${dmSans.variable} ${urbanist.variable}`;
