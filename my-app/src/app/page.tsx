// import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import QuickQuoteBuilder from "@/components/QuickQuoteBuilder";
import ServicesGrid from "@/components/ServicesGrid";
import SublimationBenefits from "@/components/SublimationBenefits";
import OrderProcess from "@/components/OrderProcess";
import BulkCtaBanner from "@/components/BulkCtaBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <QuickQuoteBuilder />
      <SublimationBenefits />
      <OrderProcess />
      <BulkCtaBanner />
    </>
  );
}
