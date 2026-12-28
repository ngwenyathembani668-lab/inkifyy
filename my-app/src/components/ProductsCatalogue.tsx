"use client";

import { useState } from "react";
import {
  Shirt,
  Layers,
  HardHat,
  CupSoda,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const categories = [
  "All Products",
  "T-Shirts",
  "Hoodies",
  "Caps",
  "Bottles & Mugs",
] as const;

type Category = (typeof categories)[number];

const products = [
  {
    id: "tshirts",
    category: "T-Shirts",
    eyebrow: "Custom Apparel",
    title: "T-Shirt Branding",
    description:
      "Lightweight, breathable custom t-shirts suited for staff uniforms, promotional events, sports days, and clothing labels.",
    icon: Shirt,
    placeholder: "T-Shirt Studio Placeholder • Front / Back Print",
    specifications: [
      "Best on white and light-coloured polyester or high-polyester blend tees",
      "Placement options: Left chest emblem, full A4/A3 front, or full back",
      "Smooth dye-infused finish designed to resist peeling associated with surface-applied prints",
    ],
    buttonLabel: "Enquire About T-Shirts on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for custom T-Shirt branding.",
  },
  {
    id: "hoodies",
    category: "Hoodies",
    eyebrow: "Winter & Teamwear",
    title: "Custom Branded Hoodies",
    description:
      "Warm pullover and zip-up hoodies customised for corporate teams, schools, clubs, and everyday streetwear.",
    icon: Layers,
    placeholder: "Hoodie Studio Placeholder • Chest & Back Print",
    specifications: [
      "Best on light-coloured sublimation-compatible polyester fleece or garments with a suitable smooth polyester outer face",
      "Crisp chest logos, sleeve branding, and bold back graphics",
      "Dye-infused printing without the heavy feel of surface-applied vinyl",
    ],
    buttonLabel: "Enquire About Hoodies on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for custom branded Hoodies.",
  },
  {
    id: "caps",
    category: "Caps",
    eyebrow: "Headwear & Promotions",
    title: "Branded Caps",
    description:
      "High-definition branded headwear for outdoor activations, staff uniforms, golf days, and event giveaways.",
    icon: HardHat,
    placeholder: "Cap Studio Placeholder • Front Panel Print",
    specifications: [
      "5-panel foam-front trucker caps and sublimation-ready polyester caps",
      "Sharp front-panel prints supporting full-colour logos and gradients",
      "Adjustable snapback fit on selected cap styles",
    ],
    buttonLabel: "Enquire About Caps on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for custom branded Caps.",
  },
  {
    id: "bottles",
    category: "Bottles & Mugs",
    eyebrow: "Drinkware & Corporate Gifts",
    title: "Sublimation Bottles & Mugs",
    description:
      "Custom-printed aluminium water bottles, travel tumblers, and ceramic mugs for client gifts, schools, and personal use.",
    icon: CupSoda,
    placeholder: "Bottle & Mug Placeholder • Wrap-Around Print",
    specifications: [
      "Polymer-coated drinkware engineered specifically for sublimation ink",
      "Supports wrap-around logos, custom names, and full-colour artwork",
      "Hand-washing is recommended for metallic bottles to help preserve the printed finish",
    ],
    buttonLabel: "Enquire About Bottles & Mugs on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for custom Sublimation Bottles & Mugs.",
  },
];

export default function ProductsCatalogue() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All Products");

  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <section aria-label="Sublimation products and services" className="bg-white">
      {/* Category Filter Bar */}
      <div className="border-b border-neutral-200 bg-neutral-50 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          <span className="mr-2 font-sans text-sm font-semibold text-neutral-800">
            Filter by:
          </span>

          {categories.map((tab) => {
            const isActive = activeCategory === tab;

            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`rounded-full border px-4 py-2 font-sans text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 ${
                  isActive
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-300 bg-white text-neutral-800 hover:border-neutral-950"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Breakdown List */}
      <div
        className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8"
        aria-live="polite"
        aria-relevant="additions removals"
      >
        {filteredProducts.map((item) => {
          const ProductIcon = item.icon;

          return (
            <article
              key={item.id}
              id={item.id}
              className="scroll-mt-28 grid grid-cols-1 items-center gap-8 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 lg:grid-cols-12"
            >
              {/* Product Visual Placeholder */}
              <div className="lg:col-span-5">
                <div className="flex h-64 flex-col items-center justify-center gap-6 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-6 sm:h-72">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-neutral-200 bg-white shadow-sm">
                    <ProductIcon
                      className="h-12 w-12 text-neutral-800"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="max-w-xs text-center font-sans text-xs font-semibold uppercase tracking-widest text-neutral-700">
                    {item.placeholder}
                  </p>
                </div>
              </div>

              {/* Product Details */}
              <div className="lg:col-span-7">
                <p className="font-sans text-xs font-bold uppercase tracking-wider text-red-600">
                  {item.eyebrow}
                </p>

                <h2 className="mt-1 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                  {item.title}
                </h2>

                <p className="mt-3 font-sans leading-relaxed text-neutral-600">
                  {item.description}
                </p>

                {/* Material & Print Specifications */}
                <ul className="mt-5 space-y-2.5 font-sans text-sm text-neutral-800">
                  {item.specifications.map((specification) => (
                    <li
                      key={specification}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <span>{specification}</span>
                    </li>
                  ))}
                </ul>

                {/* WhatsApp Enquiry */}
                <div className="mt-7">
                  <a
                    href={getWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.buttonLabel} (opens WhatsApp in a new tab)`}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#13823c] px-6 py-4 text-center font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6b31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 sm:w-auto"
                  >
                    <MessageCircle
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    {item.buttonLabel}
                  </a>
                </div>
              </div>
            </article>
          );
        })}

        {filteredProducts.length === 0 && (
          <p className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center font-sans text-neutral-600">
            No products found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
