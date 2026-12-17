import type { Metadata } from "next";
import { WebsiteBuilder } from "@/features/website/WebsiteBuilder";

export const metadata: Metadata = {
  title: "Your website · Creators.app",
  description: "Preview your creator website and pick a colour and font.",
};

export default function WebsitePage() {
  return <WebsiteBuilder />;
}
