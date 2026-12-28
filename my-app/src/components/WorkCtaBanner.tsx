
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function WorkCtaBanner() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Inkify Digital Solutions! I have a design/reference idea I'd like to get quoted for printing."
  );

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-8 text-white sm:p-12">
          <div className="mb-6 h-1.5 w-14 rounded-full bg-red-600" />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-red-400">
                Have a Design or Reference Idea?
              </p>

              <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                Send Us Your Artwork on WhatsApp
              </h2>

              <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-neutral-300">
                Share your logo, text, or a reference image of the placement
                you want. Tell us which items and quantities you need, and
                we&apos;ll confirm print feasibility and send your quote.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#13823c] px-7 py-4 font-sans font-semibold text-white transition-colors hover:bg-[#0f6b31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto lg:w-full"
              >
                <MessageCircle
                  className="h-5 w-5"
                  aria-hidden="true"
                />
                Send Design Idea on WhatsApp
              </a>

              <Link
                href="/guidelines"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-7 py-4 font-sans font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto lg:w-full"
              >
                Check File Format Rules
                <ArrowRight
                  className="h-4 w-4"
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
