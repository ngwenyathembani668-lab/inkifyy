
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function ProductsCtaBanner() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Inkify Digital Solutions! I'd like a quote for a custom mix of printed items."
  );

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-950 text-white rounded-3xl p-8 sm:p-12 border border-neutral-800">
          {/* Red Accent */}
          <div className="w-14 h-1.5 bg-red-600 rounded-full mb-6" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                Custom Bundles &amp; Special Requests
              </p>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 leading-tight font-heading">
                Need a Mix of Apparel &amp; Drinkware?
              </h2>

              <p className="text-neutral-300 text-base mt-3 max-w-2xl leading-relaxed font-sans">
                Combine branded t-shirts, hoodies, caps, and sublimation
                bottles in one order. Message us your item list and
                quantities on WhatsApp for a combined quote.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Request a custom bundle quote on WhatsApp"
                className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 bg-[#13823c] hover:bg-[#0f6b31] text-white font-semibold px-7 py-4 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <MessageCircle
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                />
                <span>Request a Custom Bundle Quote</span>
              </a>

              {/* Packages Link */}
              <Link
                href="/packages"
                className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 font-semibold px-7 py-4 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Compare Bulk Packages</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0"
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
