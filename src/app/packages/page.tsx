import type { Metadata } from "next";
import OurPackagesSection from "@/components/home/OurPackagesSection";

export const metadata: Metadata = {
  title: "Packages & Pricing — Nerdvana",
  description:
    "Explore Nerdvana's all-in-one, technology and creative package engagements.",
};

export default function PackagesPage() {
  return (
    <div className="pt-20 md:pt-28 min-h-screen bg-[#0A0A0A]">
      <OurPackagesSection />
    </div>
  );
}
