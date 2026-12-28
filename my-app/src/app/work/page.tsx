import type { Metadata } from "next";

import WorkHero from "@/components/WorkHero";
import PortfolioGrid from "@/components/PortfolioGrid";
import PrintStandards from "@/components/PrintStandards";
import WorkCtaBanner from "@/components/WorkCtaBanner";

export const metadata: Metadata = {
  title: "Our Work & Print Placements | Inkify Digital Solutions",
  description:
    "View sublimation print placement samples for custom t-shirts, hoodies, branded caps, and drinkware from Inkify Digital Solutions.",
};

export default function WorkPage() {
  return (
    <div className="bg-white">
      <WorkHero />
      <PortfolioGrid />
      <PrintStandards />
      <WorkCtaBanner />

      {/* Sections 2, 3, and 4 can be added below this header. */}
    </div>
  );
}
