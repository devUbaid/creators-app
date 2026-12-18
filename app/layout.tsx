import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { DemoPanel } from "@/features/demo/DemoPanel";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creators.app",
  description: "Sign up, get your own creator website and manage paid 1:1 calls.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        {children}
        <DemoPanel />
      </body>
    </html>
  );
}
