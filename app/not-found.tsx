import type { Metadata } from "next";
import Link from "next/link";
import { StatusScreen } from "@/components/layout/StatusScreen";
import { buttonClasses } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found · Creators.app",
};

export default function NotFound() {
  return (
    <StatusScreen title="Page not found" message="This page doesn't exist or has moved.">
      <Link href="/" className={buttonClasses("primary", "md")}>
        Go to home
      </Link>
    </StatusScreen>
  );
}
