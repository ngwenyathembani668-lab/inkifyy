
import type { Metadata } from "next";
import ProductsHero from "@/components/ProductsHero";
import ProductsCatalogue from "@/components/ProductsCatalogue";
import FabricCompatibilityNote from "@/components/FabricCompatibilityNote";
import ProductsCtaBanner from "@/components/ProductsCtaBanner";

export const metadata: Metadata = {
  title: "Products & Sublimation Services | Inkify Digital Solutions",
  description:
    "Browse custom sublimation t-shirts, hoodies, caps, and bottles from Inkify Digital Solutions. Request a fast quote via WhatsApp.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <ProductsHero />
      <ProductsCatalogue />
      <FabricCompatibilityNote />
      <ProductsCtaBanner />

      {/* Section 2: Product Categories */}
      {/* Section 3: Product Details */}
      {/* Section 4: Final Quote CTA */}
    </div>
  );
}
