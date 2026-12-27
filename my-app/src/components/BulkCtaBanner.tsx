
import Link from "next/link";
import {
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const bulkFeatures = [
  "Staff Uniforms & Workwear",
  "School & Sports Kits",
  "Events, Churches & Promotions",
];

const bulkWhatsAppMessage =
  "Hi Inkify Digital Solutions! I'd like to enquire about bulk pricing for an upcoming order.";

export default function BulkCtaBanner() {
  return (
    <section
      id="bulk-orders"
      aria-labelledby="bulk-cta-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* High-Contrast Conversion Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 p-8 text-white sm:p-12 lg:p-16">

          {/* Subtle Decorative Accent */}
          <div
            aria-hidden="true"
            className="mb-6 h-1.5 w-16 rounded-full bg-red-600"
          />

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">

            {/* Left Column: Main Content */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                Corporate, School & Event Orders
              </p>

              <h2
                id="bulk-cta-heading"
                className="mt-2 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl"
              >
                Ordering for a Team, Event, or Business?
              </h2>

              <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-neutral-300 sm:text-lg">
                We offer tiered bulk pricing on custom t-shirts,
                hoodies, caps, and sublimation drinkware. Send us
                your item list and quantities on WhatsApp for a
                tailored volume quote.
              </p>

              {/* Audience and Feature Bullets */}
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm text-neutral-300">
                {bulkFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="inline-flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-red-400"
                      aria-hidden="true"
                    />

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Conversion Actions */}
            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">

              {/* Primary WhatsApp CTA */}
              <a
                href={getWhatsAppUrl(bulkWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#13823c] px-7 py-4 font-sans font-semibold text-white transition-colors hover:bg-[#0f6b31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 sm:w-auto lg:w-full"
              >
                <MessageCircle
                  size={20}
                  aria-hidden="true"
                />

                Request a Bulk Quote on WhatsApp
              </a>

              {/* Secondary Packages Link */}
              <Link
                href="/packages"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-7 py-4 font-sans font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 sm:w-auto lg:w-full"
              >
                View Bulk Packages

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
