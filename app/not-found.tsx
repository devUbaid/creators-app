import type { Metadata } from "next";
import Link from "next/link";
import { StatusScreen } from "@/components/layout/StatusScreen";

export const metadata: Metadata = {
  title: "Page not found · Creators.app",
};

export default function NotFound() {
  return (
    <StatusScreen title="Page not found" message="This page doesn't exist or has moved.">
      <Link
        href="/"
        className="inline-flex h-10 items-center rounded-md bg-button-primary px-4 text-button-md text-text-inverse transition-colors hover:bg-button-primary-hover"
      >
        Go to home
      </Link>
    </StatusScreen>
  );
}
