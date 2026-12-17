import type { Metadata } from "next";
import { BioHub } from "@/modules/links/components/bio-hub";

export const metadata: Metadata = {
  title: "Links",
  description: "All official links, latest film, lookbook, gear kit and brand collaboration bookings for Aria Noor.",
};

export default function LinksPage() {
  return <BioHub />;
}
