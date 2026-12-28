import type { Metadata } from "next";

import GuidelinesHero from "@/components/GuidelinesHero";
import ArtworkChecklist from "@/components/ArtworkChecklist";
import CareInstructions from "@/components/CareInstructions";
import OrderFaqSection from "@/components/OrderFaqSection";

export const metadata: Metadata = {
  title: "Artwork Guidelines & FAQ | Inkify Digital Solutions",
  description:
    "Learn how to prepare print-ready artwork for sublimation t-shirts, hoodies, caps, and bottles, plus answers to common ordering questions.",
};

export default function GuidelinesPage() {
  return (
    <div className="bg-white">
      <GuidelinesHero />
      <ArtworkChecklist />
      <CareInstructions />
      <OrderFaqSection />
      {/* Sections 2, 3, and 4 can be added below this header. */}
    </div>
  );
}
