
import type { Metadata } from "next";
import PackagesHero from "@/components/PackagesHero";
import PricingTiers from "@/components/PricingTiers";
import BundleIdeas from "@/components/BundleIdeas";
import BulkTermsBanner from "@/components/BulkTermsBanner";

export const metadata: Metadata = {
  title: "Bulk & Event Printing Packages | Inkify Digital Solutions",
  description:
    "Request custom volume quotes for branded t-shirts, hoodies, caps, and sublimation bottles for teams, schools, and events via WhatsApp.",
};

export default function PackagesPage() {
  return (
    <div className="bg-white">
      <PackagesHero />
      <PricingTiers />
      <BundleIdeas />
      <BulkTermsBanner />
    </div>
  );
}
