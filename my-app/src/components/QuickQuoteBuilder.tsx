
"use client";

import { useState } from "react";
import {
  Shirt,
  Layers,
  HardHat,
  CupSoda,
  MessageCircle,
  Sparkles,
  Check,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const products = [
  {
    name: "T-Shirt Branding",
    icon: Shirt,
  },
  {
    name: "Custom Hoodies",
    icon: Layers,
  },
  {
    name: "Branded Caps",
    icon: HardHat,
  },
  {
    name: "Sublimation Bottles",
    icon: CupSoda,
  },
];

const quantities = [
  "1–9 Units (Single / Small)",
  "10–25 Units (Team / Event)",
  "26–50 Units (Business)",
  "50+ Units (Bulk Order)",
];

export default function QuickQuoteBuilder() {
  const [selectedProduct, setSelectedProduct] =
    useState("T-Shirt Branding");

  const [selectedQuantity, setSelectedQuantity] =
    useState("10–25 Units (Team / Event)");

  const [printNotes, setPrintNotes] = useState("");

  const formattedMessage = `Hi Inkify Digital Solutions! I'd like a quote for:
• Product: ${selectedProduct}
• Quantity: ${selectedQuantity}
• Notes: ${printNotes.trim() || "Will share design details in chat"}`;

  return (
    <section
      id="quick-quote"
      aria-labelledby="quote-heading"
      className="border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Instant WhatsApp Quote
          </p>

          <h2
            id="quote-heading"
            className="mt-2 font-heading text-3xl font-extrabold text-neutral-950 sm:text-4xl"
          >
            Build Your Custom Print Request
          </h2>

          <p className="mt-3 font-sans text-neutral-600">
            Select your items and quantity below. We’ll format your
            request automatically so you can send it straight to
            our print team on WhatsApp.
          </p>
        </div>

        {/* Interactive Builder */}
        <div className="mt-10 rounded-2xl border-2 border-neutral-950 bg-white p-6 shadow-sm sm:p-10">

          {/* Step 1: Product Selection */}
          <fieldset>
            <legend className="font-heading text-lg font-bold text-neutral-950">
              1. Choose What You Want Branded
            </legend>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {products.map((product) => {
                const Icon = product.icon;
                const isSelected =
                  selectedProduct === product.name;

                return (
                  <button
                    key={product.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedProduct(product.name)}
                    className={`relative flex min-h-32 flex-col items-center justify-center gap-3 rounded-xl border p-4 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-neutral-950 bg-neutral-950 text-white"
                        : "border-neutral-300 bg-neutral-50 text-neutral-950 hover:border-neutral-950"
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-white">
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}

                    <Icon size={26} strokeWidth={1.8} />

                    <span className="text-sm font-semibold">
                      {product.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 2: Quantity Selection */}
          <fieldset className="mt-8">
            <legend className="font-heading text-lg font-bold text-neutral-950">
              2. Estimated Quantity
            </legend>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quantities.map((quantity) => {
                const isSelected =
                  selectedQuantity === quantity;

                return (
                  <button
                    key={quantity}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedQuantity(quantity)}
                    className={`flex min-h-16 items-center justify-center rounded-xl border px-3 py-3 text-center text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-red-600 bg-red-600 font-semibold text-white"
                        : "border-neutral-300 bg-white font-medium text-neutral-950 hover:border-neutral-950"
                    }`}
                  >
                    {quantity}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 3: Optional Print Details */}
          <div className="mt-8">
            <label
              htmlFor="print-notes"
              className="font-heading text-lg font-bold text-neutral-950"
            >
              3. Print Details & Colours (Optional)
            </label>

            <textarea
              id="print-notes"
              rows={3}
              value={printNotes}
              onChange={(event) =>
                setPrintNotes(event.target.value)
              }
              placeholder="e.g. White crew-neck t-shirts with full-colour chest logo and back text..."
              className="mt-3 w-full resize-y rounded-xl border border-neutral-300 p-3.5 font-sans text-sm text-neutral-950 placeholder:text-neutral-600 focus:border-neutral-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            />
          </div>

          {/* Live WhatsApp Message Preview */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4"
          >
            <div className="flex items-center gap-2">
              <Sparkles
                size={16}
                className="text-red-600"
                aria-hidden="true"
              />

              <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                WhatsApp Message Preview
              </p>
            </div>

            <p className="mt-2 whitespace-pre-line font-sans text-sm leading-relaxed text-neutral-800">
              {formattedMessage}
            </p>
          </div>

          {/* WhatsApp Submit CTA */}
          <a
            href={getWhatsAppUrl(formattedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#13823c] px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6b31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <MessageCircle size={21} aria-hidden="true" />

            Send Quote Request to WhatsApp
          </a>

          <p className="mt-3 text-center font-sans text-xs text-neutral-600">
            Opens WhatsApp directly—you can attach your logo or
            artwork right after sending.
          </p>
        </div>

        {/* Honest Pricing Information */}
        <p className="mx-auto mt-6 max-w-2xl text-center font-sans text-sm leading-relaxed text-neutral-600">
          Every order is different. Pricing depends on your
          garment choice, print placement, and order volume.
          Send your specifications through WhatsApp so our team
          can provide an accurate custom quote.
        </p>
      </div>
    </section>
  );
}
