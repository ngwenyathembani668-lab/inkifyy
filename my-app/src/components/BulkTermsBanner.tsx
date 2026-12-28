
import Link from "next/link";
import {
  FileCheck2,
  Clock,
  Truck,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

const orderSteps = [
  {
    id: "approval",
    icon: FileCheck2,
    title: "1. Sizes & Layout Approval",
    description:
      "Send us your size breakdown (e.g., S, M, L, XL) and high-resolution logo on WhatsApp. We share a digital placement preview for your approval before pressing begins.",
  },
  {
    id: "production",
    icon: Clock,
    title: "2. Production Scheduling",
    description:
      "Turnaround times depend on total quantity and blank availability. We confirm an estimated completion date upfront on WhatsApp before you pay your deposit.",
  },
  {
    id: "delivery",
    icon: Truck,
    title: "3. Collection or Courier",
    description:
      "Once your bulk order passes our final print check, you can collect directly or arrange nationwide courier delivery across South Africa.",
  },
];

export default function BulkTermsBanner() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Inkify Digital Solutions! I'd like to request a bulk printing quote. Here are my item details:"
  );

  return (
    <section className="bg-neutral-50 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Before You Place a Bulk Order
          </p>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 mt-2 font-heading">
            How Bulk Production &amp; Delivery Work
          </h2>

          <p className="text-neutral-600 max-w-2xl mt-3 leading-relaxed font-sans">
            Clear steps from quote to dispatch so your team or event
            stays on schedule.
          </p>
        </div>

        {/* Practical Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {orderSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.id}
                className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8"
              >
                <Icon
                  className="w-6 h-6 text-red-600"
                  aria-hidden="true"
                />

                <h3 className="text-lg font-bold text-neutral-950 mt-6 font-heading">
                  {step.title}
                </h3>

                <p className="text-sm text-neutral-700 mt-3 leading-relaxed font-sans">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Bottom Conversion Card */}
        <div className="mt-12 bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 border border-neutral-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">

          {/* Left Content */}
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-red-400">
              Ready to Start?
            </p>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
              Send Us Your Bulk Item List on WhatsApp
            </h3>

            <p className="text-neutral-300 text-sm sm:text-base mt-2 max-w-xl leading-relaxed font-sans">
              Tell us which items you need, your estimated quantity,
              and your event or deadline date—we&apos;ll prepare your
              custom quote.
            </p>
          </div>

          {/* Right Actions */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">

            {/* WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get a bulk printing quote on WhatsApp"
              className="inline-flex items-center justify-center gap-2.5 bg-[#13823c] hover:bg-[#0f6b31] text-white font-semibold px-7 py-4 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <MessageCircle
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              />

              <span>Get a Bulk Quote on WhatsApp</span>
            </a>

            {/* Artwork Guidelines Link */}
            <Link
              href="/guidelines"
              className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 font-semibold px-6 py-4 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Artwork Guidelines</span>

              <ArrowRight
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              />
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
