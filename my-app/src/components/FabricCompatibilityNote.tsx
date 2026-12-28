
import {
  CheckCircle2,
  Package,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const compatibleMaterials = [
  {
    title: "White & Light-Coloured Fabrics",
    description:
      "Sublimation ink is translucent, so light base colours produce the sharpest, truest tones.",
  },
  {
    title: "Polyester & High-Poly Blends",
    description:
      "Apparel with 65%–100% polyester content is generally best suited to sublimation, allowing the dye to bond with the synthetic fibres.",
  },
  {
    title: "Polymer-Coated Drinkware & Caps",
    description:
      "Specially coated bottles, mugs, and foam-front caps engineered for heat-press transfer.",
  },
];

export default function FabricCompatibilityNote() {
  return (
    <section className="border-t border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Section Header */}
        <div>
          <p className="font-sans text-xs font-bold uppercase tracking-wider text-red-600">
            Good to Know Before Ordering
          </p>

          <h2 className="mt-2 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl">
            Garment Supply &amp; Sublimation Compatibility
          </h2>

          <p className="mt-3 max-w-2xl font-sans leading-relaxed text-neutral-600">
            Sublimation relies on heat-activated dye bonding with synthetic
            fibres and coated surfaces. Here is how we ensure your print
            comes out crisp and vibrant.
          </p>
        </div>

        {/* Two-Column Guidance Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Compatible Materials */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2
                className="h-6 w-6 shrink-0 text-red-600"
                aria-hidden="true"
              />

              <h3 className="font-heading text-lg font-bold text-neutral-950">
                What Works Best
              </h3>
            </div>

            <ul className="mt-4 space-y-3 font-sans text-sm text-neutral-700">
              {compatibleMaterials.map((material) => (
                <li key={material.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                    aria-hidden="true"
                  />

                  <p>
                    <strong className="font-semibold text-neutral-950">
                      {material.title}:
                    </strong>{" "}
                    {material.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="font-sans text-sm leading-relaxed text-neutral-700">
                <strong className="font-semibold text-neutral-950">
                  Important:
                </strong>{" "}
                Standard sublimation is not suitable for 100% cotton or dark
                garments without specialised preparation or alternative
                printing methods.
              </p>
            </div>
          </article>

          {/* Card 2: Blank Supply */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Package
                className="h-6 w-6 shrink-0 text-neutral-950"
                aria-hidden="true"
              />

              <h3 className="font-heading text-lg font-bold text-neutral-950">
                Need Blanks or Supplying Your Own?
              </h3>
            </div>

            <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-neutral-700">
              <p>
                We can source and supply blank sublimation-ready t-shirts,
                hoodies, caps, and drinkware for your order so you don&apos;t have
                to shop around.
              </p>

              <p>
                Already bought your own garments? Send us a quick photo of the
                fabric care label on WhatsApp before dropping them off so we
                can confirm compatibility.
              </p>
            </div>

            <div className="mt-5 border-t border-neutral-200 pt-4">
              <a
                href={getWhatsAppUrl(
                  "Hi Inkify Digital Solutions! I'd like to check if my garments/items are suitable for sublimation printing."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-950 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
              >
                <MessageCircle
                  className="h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />

                <span>Check Garment Compatibility on WhatsApp</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
