
import Link from "next/link";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Shirt,
  Sparkles,
} from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

const trustPoints = [
  "Fade-Resistant Sublimation Ink",
  "No Minimum Order Quantity",
  "Bulk Discounts Available",
];

const products = [
  {
    name: "Custom T-Shirts",
    description: "Polyester and performance fabric printing.",
    icon: Shirt,
    accent: "bg-red-50 text-red-600",
    preview: "T-SHIRT",
  },
  {
    name: "Branded Hoodies",
    description: "Custom apparel with your own design.",
    icon: Shirt,
    accent: "bg-neutral-100 text-neutral-950",
    preview: "HOODIE",
  },
  {
    name: "Sublimation Caps",
    description: "Personalised headwear and branding.",
    icon: Sparkles,
    accent: "bg-red-50 text-red-600",
    preview: "CAP",
  },
  {
    name: "Custom Bottles",
    description: "Coated drinkware with vibrant prints.",
    icon: Sparkles,
    accent: "bg-neutral-100 text-neutral-950",
    preview: "BOTTLE",
  },
];

export default function HeroSection() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

        {/* Left Column: Value Proposition */}
        <div className="flex flex-col items-start">

          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-red-600" />

            <span className="text-xs font-bold tracking-wide text-red-700 sm:text-sm">
              Custom Sublimation Printing • Single & Bulk Orders
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-7 font-heading text-4xl leading-[1.1] font-extrabold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Vibrant Custom Printing{" "}
            <span className="text-red-600">
              Built to Last.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg">
            We brand custom t-shirts, hoodies, caps, and sublimation
            bottles for businesses, events, schools, and everyday wear.
            Send us your design on WhatsApp for a fast, no-obligation quote.
          </p>

          {/* Conversion CTAs */}
          <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <a
              href={getWhatsAppUrl(
                "Hi Inkify Digital Solutions! I'd like to enquire about custom sublimation printing."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-neutral-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-neutral-800 hover:shadow-lg active:scale-[0.98] sm:text-base"
            >
              <MessageCircle
                className="h-5 w-5 text-emerald-700"
                strokeWidth={2.2}
              />

              Get a Quote on WhatsApp
            </a>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-neutral-300 bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition-all duration-200 hover:border-neutral-400 hover:bg-neutral-100 active:scale-[0.98] sm:text-base"
            >
              View Products

              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Trust Points */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-red-600" />

                <span className="text-sm font-medium text-neutral-600">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Product Showcase */}
        <div className="relative">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 shadow-sm sm:p-8">

            {/* Showcase Header */}
            <div className="mb-7 flex items-center justify-between gap-3">
              <div>
                <p className="font-heading text-lg font-bold text-neutral-950">
                  The Inkify Collection
                </p>

                <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
                  Custom products. Your unique design.
                </p>
              </div>

              <span className="rounded-full border border-red-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-red-600 sm:text-xs">
                Print Studio
              </span>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {products.map((product) => {
                const Icon = product.icon;

                return (
                  <div
                    key={product.name}
                    className="group flex min-h-48 flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-md sm:min-h-53.75 sm:p-5"
                  >
                    {/* Product Icon */}
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${product.accent}`}
                      >
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </div>

                      <Sparkles className="h-4 w-4 text-neutral-300 transition-colors group-hover:text-red-500" />
                    </div>

                    {/* Geometric Product Preview */}
                    <div className="my-4 flex flex-1 items-center justify-center">
                      <div className="relative flex h-16 w-full max-w-36 items-center justify-center rounded-lg border border-dashed border-neutral-300 bg-neutral-50">
                        <span className="font-heading text-sm font-extrabold tracking-[0.2em] text-neutral-600">
                          {product.preview}
                        </span>

                        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-red-600" />
                      </div>
                    </div>

                    {/* Product Details */}
                    <div>
                      <h3 className="font-heading text-sm font-bold text-neutral-950 sm:text-base">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-neutral-500">
                        {product.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Honest Placeholder Notice */}
            <div className="mt-5 rounded-lg border border-dashed border-red-200 bg-red-50/70 px-4 py-3 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-red-700 sm:text-xs">
                Sample Print Preview — Replace With Your Photo
              </p>
            </div>

            {/* Bottom Studio Bar */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-200 pt-5">
              <div>
                <p className="font-heading text-sm font-bold text-neutral-950">
                  Inkify Print Studio
                </p>

                <p className="mt-1 text-xs text-neutral-500">
                  Ready for Your Logo
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-white">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Decorative Accent */}
          <div className="absolute -right-3 -top-3 -z-10 h-24 w-24 rounded-2xl bg-red-100 sm:-right-5 sm:-top-5 sm:h-32 sm:w-32" />
          <div className="absolute -bottom-3 -left-3 -z-10 h-20 w-20 rounded-2xl bg-neutral-100 sm:-bottom-5 sm:-left-5 sm:h-28 sm:w-28" />
        </div>
      </div>
    </section>
  );
}
