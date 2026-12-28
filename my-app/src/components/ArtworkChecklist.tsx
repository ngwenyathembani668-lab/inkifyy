
import {
  FileImage,
  Maximize2,
  Palette,
  Smartphone,
  MessageCircle,
} from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

const artworkGuidelines = [
  {
    icon: FileImage,
    iconStyle: "bg-red-50 text-red-600",
    title: "1. Preferred File Formats",
    description:
      "Send high-resolution PNG files (with a transparent background if no box backdrop is wanted), print-ready PDFs, or vector AI / EPS / SVG files.",
  },
  {
    icon: Maximize2,
    iconStyle: "bg-neutral-950 text-white",
    title: "2. 300 DPI Resolution",
    description:
      "Export artwork at 300 DPI at the actual print size you want. Low-resolution screenshots from social media often print blurry when enlarged.",
  },
  {
    icon: Palette,
    iconStyle: "bg-red-50 text-red-600",
    title: "3. Colour & White-Area Rules",
    description:
      "Sublimation printers do not print white ink—any white areas in your design take on the colour of the blank garment or mug. Minor shade shifts between phone screens and physical prints are normal.",
  },
];

export default function ArtworkChecklist() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Inkify Digital Solutions! I'd like to send my artwork file for a print quality check."
  );

  return (
    <section
      aria-labelledby="artwork-checklist-heading"
      className="border-b border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            File Setup Guide
          </p>

          <h2
            id="artwork-checklist-heading"
            className="mt-2 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl"
          >
            How to Prepare Print-Ready Artwork
          </h2>

          <p className="mt-3 font-sans text-neutral-600">
            Clean source files help prevent pixelation and blurry edges when
            heat-pressed onto apparel or drinkware.
          </p>
        </div>

        {/* Artwork Checklist Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {artworkGuidelines.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconStyle}`}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 font-heading text-lg font-bold text-neutral-950">
                  {item.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-700">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* WhatsApp Pro Tip Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white lg:flex-row lg:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <Smartphone
              className="mt-1 h-7 w-7 shrink-0 text-red-400"
              aria-hidden="true"
            />

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                WhatsApp Sending Tip
              </p>

              <h3 className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
                Send Your Artwork as a &apos;Document&apos; in WhatsApp
              </h3>

              <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-neutral-300">
                Sending a logo as a normal WhatsApp photo automatically
                compresses and blurs the image. Tap the paperclip (+) icon
                → choose &apos;Document&apos; → and select your PNG or PDF
                file at full quality.
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#13823c] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f6b31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label="Send your artwork file to Inkify Digital Solutions on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Send File for Check
          </a>
        </div>
      </div>
    </section>
  );
}
