
import type { Metadata } from "next";

import ContactHero from "@/components/ContactHero";
import ContactQuoteSection from "@/components/ContactQuoteSection";
import DeliveryInfoBanner from "@/components/DeliveryInfoBanner";

export const metadata: Metadata = {
  title: "Contact & Request a Quote | Inkify Digital Solutions",
  description:
    "Contact Inkify Digital Solutions on WhatsApp or prepare a custom sublimation printing quote for t-shirts, hoodies, caps, and bottles.",
};

export default function ContactPage() {
  return (
    <main>
      <div className="bg-white">
        <ContactHero />
      </div>
      <div className="bg-gray-100">
        <ContactQuoteSection />
      </div>
      <div className="bg-white">
        <DeliveryInfoBanner />
      </div>
    </main>
  );
}
