import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { PLACEHOLDER_SECTIONS } from "@/components/layout/nav";

interface SectionProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return Object.keys(PLACEHOLDER_SECTIONS).map((section) => ({ section }));
}

export async function generateMetadata({ params }: SectionProps): Promise<Metadata> {
  const { section } = await params;
  const title = PLACEHOLDER_SECTIONS[section];
  return { title: title ? `${title} · Creators.app` : "Creators.app" };
}

export default async function SectionPlaceholder({ params }: SectionProps) {
  const { section } = await params;
  const title = PLACEHOLDER_SECTIONS[section];
  if (!title) notFound();

  return (
    <PageContainer title={title} subtitle="This section isn't part of the current designs.">
      <div className="mt-8 rounded-2xl border border-border-default px-6 py-12 text-center text-body-sm text-text-secondary">
        Coming soon.
      </div>
    </PageContainer>
  );
}
