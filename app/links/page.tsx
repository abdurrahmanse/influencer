import type { Metadata } from "next";
import { linksPage } from "@/data/links";
import { BioHub } from "@/modules/links/components/bio-hub";

export const metadata: Metadata = linksPage.metadata;

export default function LinksPage() {
  return <BioHub />;
}
