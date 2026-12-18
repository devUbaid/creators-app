import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "Past calls · Creators.app",
  description: "Calls you've already taken.",
};

export default function PastCallsPage() {
  return (
    <PageContainer title="Past calls" subtitle="Calls you've already taken.">
      <Link href="/dashboard/bookings" className="mt-6 inline-flex items-center gap-1.5 text-body-sm-medium text-text-primary">
        <ArrowLeftIcon aria-hidden="true" size={14} />
        Bookings
      </Link>
      <div className="mt-6 rounded-2xl border border-border-default px-6 py-12 text-center text-body-sm text-text-secondary">
        Coming soon.
      </div>
    </PageContainer>
  );
}
