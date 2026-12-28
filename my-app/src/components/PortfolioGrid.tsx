
"use client";

import { useState } from "react";
import {
  CupSoda,
  HardHat,
  Layers,
  MessageCircle,
  Shirt,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

type Category = "All Samples" | "T-Shirts" | "Hoodies" | "Caps" | "Bottles & Mugs";

type PortfolioSample = {
  id: number;
  category: Exclude<Category, "All Samples">;
  title: string;
  description: string;
  placeholder: string;
  icon: LucideIcon;
  whatsappMessage: string;
};

const categories: Category[] = [
  "All Samples",
  "T-Shirts",
  "Hoodies",
  "Caps",
  "Bottles & Mugs",
];

const samples: PortfolioSample[] = [
  {
    id: 1,
    category: "T-Shirts",
    title: "Left Chest Logo + Full Back Print",
    description:
      "Ideal for company workwear and event crew tees on white or light polyester-blend shirts.",
    placeholder: "Sample Layout 01 • Replace With Photo",
    icon: Shirt,
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for a T-Shirt with a Left Chest Logo + Full Back Print.",
  },
  {
    id: 2,
    category: "T-Shirts",
    title: "Full-Front A3 Graphic Tee",
    description:
      "High-detail full-colour front graphic suited for clothing brands, sports days, and promotional launches.",
    placeholder: "Sample Layout 02 • Replace With Photo",
    icon: Shirt,
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for a Full-Front A3 Graphic T-Shirt.",
  },
  {
    id: 3,
    category: "Hoodies",
    title: "Team Pullover Hoodie — Center Chest",
    description:
      "Clean chest emblem or bold back print pressed onto light-toned sublimation-compatible poly-fleece hoodies.",
    placeholder: "Sample Layout 03 • Replace With Photo",
    icon: Layers,
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for a Custom Branded Hoodie.",
  },
  {
    id: 4,
    category: "Caps",
    title: "5-Panel Foam-Front Trucker Cap",
    description:
      "Vibrant full-colour front panel branding for outdoor activations, golf days, and staff headwear.",
    placeholder: "Sample Layout 04 • Replace With Photo",
    icon: HardHat,
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for Custom Branded Trucker Caps.",
  },
  {
    id: 5,
    category: "Bottles & Mugs",
    title: "360° Wrap-Around Sublimation Bottle",
    description:
      "Full-circumference logo, gradient, or personalised name print on polymer-coated water bottles.",
    placeholder: "Sample Layout 05 • Replace With Photo",
    icon: CupSoda,
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for 360° Wrap-Around Sublimation Bottles.",
  },
  {
    id: 6,
    category: "Bottles & Mugs",
    title: "Corporate & Gift Ceramic Mug",
    description:
      "Sharp photo or company branding pressed onto polymer-coated ceramic mugs for office desks and gifting.",
    placeholder: "Sample Layout 06 • Replace With Photo",
    icon: CupSoda,
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for Custom Sublimation Ceramic Mugs.",
  },
];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All Samples");

  const filteredSamples =
    activeCategory === "All Samples"
      ? samples
      : samples.filter((sample) => sample.category === activeCategory);

  return (
    <section aria-label="Sample sublimation print showcase">
      <div className="border-b border-neutral-200 bg-neutral-50 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          <span className="mr-2 font-sans text-sm font-semibold text-neutral-800">
            Filter samples:
          </span>

          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 font-sans text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                  isActive
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-300 bg-white text-neutral-800 hover:border-neutral-950"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl">
            Explore Our Print Layouts
          </h2>

          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            Browse sample placement styles, product surfaces, and print
            coverage ideas. These are illustrative layouts, not photographs
            of completed customer orders.
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {filteredSamples.map((sample) => {
            const SampleIcon = sample.icon;

            return (
              <article
                key={sample.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-950"
              >
                <div>
                  <div className="flex h-56 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-neutral-300 bg-neutral-50">
                    <SampleIcon
                      className="h-10 w-10 text-neutral-800"
                      aria-hidden="true"
                    />

                    <p className="px-4 text-center font-sans text-xs font-semibold uppercase tracking-widest text-neutral-600">
                      {sample.placeholder}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-red-700">
                      {sample.category}
                    </span>

                    <h3 className="mt-4 font-heading text-xl font-bold text-neutral-950">
                      {sample.title}
                    </h3>

                    <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
                      {sample.description}
                    </p>
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(sample.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-between border-t border-neutral-200 pt-4 font-sans text-sm font-semibold text-neutral-950 transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                >
                  <span>Request Similar Layout</span>

                  <MessageCircle
                    className="h-5 w-5 text-emerald-700"
                    aria-hidden="true"
                  />
                </a>
              </article>
            );
          })}
        </div>

        {filteredSamples.length === 0 && (
          <p className="py-14 text-center font-sans text-neutral-600">
            No sample layouts are available in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
