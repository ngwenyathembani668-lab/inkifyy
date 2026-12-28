
import {
  Shirt,
  CupSoda,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const apparelCare = [
  {
    type: "good",
    text: "Machine wash cold or lukewarm (30°C) on a gentle cycle.",
  },
  {
    type: "good",
    text: "Turn garments inside-out before washing to reduce surface friction.",
  },
  {
    type: "good",
    text: "Hang dry in the shade where possible; avoid high tumble-dryer heat.",
  },
  {
    type: "warning",
    text: "Do not use chlorine bleach, harsh stain removers, or direct high-heat ironing on printed areas.",
  },
  {
    type: "warning",
    text: "Spot-clean branded caps gently with a damp cloth and mild soap rather than machine washing.",
  },
];

const drinkwareCare = [
  {
    type: "good",
    text: "Hand-wash aluminium and stainless steel water bottles with warm soapy water and a soft sponge.",
  },
  {
    type: "good",
    text: "Polymer-coated ceramic mugs are safe for everyday use; gentle hand-washing helps preserve long-term surface gloss.",
  },
  {
    type: "warning",
    text: "Avoid abrasive scouring pads or steel wool that can scratch the outer polymer coating.",
  },
  {
    type: "warning",
    text: "Do not place metal sublimation bottles in a microwave or high-heat commercial dishwasher.",
  },
];

function CareList({
  items,
}: {
  items: { type: string; text: string }[];
}) {
  return (
    <ul className="mt-5 space-y-3 font-sans text-sm text-neutral-700">
      {items.map((item) => {
        const isGood = item.type === "good";
        const Icon = isGood ? CheckCircle2 : AlertTriangle;

        return (
          <li key={item.text} className="flex items-start gap-3">
            <Icon
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                isGood ? "text-red-600" : "text-neutral-950"
              }`}
              aria-hidden="true"
            />
            <span className="leading-relaxed">{item.text}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function CareInstructions() {
  return (
    <section
      aria-labelledby="care-instructions-heading"
      className="border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Aftercare & Maintenance
          </p>

          <h2
            id="care-instructions-heading"
            className="mt-2 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl"
          >
            Wash & Care Instructions
          </h2>

          <p className="mt-3 font-sans text-neutral-600">
            Sublimation dye bonds directly with synthetic fibres and polymer
            coatings. Following these simple care tips helps keep colours
            vibrant over time.
          </p>
        </div>

        {/* Care Guide Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Apparel & Headwear */}
          <article className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white"
                aria-hidden="true"
              >
                <Shirt className="h-5 w-5" />
              </div>

              <h3 className="font-heading text-xl font-bold text-neutral-950">
                T-Shirts, Hoodies & Caps
              </h3>
            </div>

            <CareList items={apparelCare} />
          </article>

          {/* Bottles, Tumblers & Mugs */}
          <article className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white"
                aria-hidden="true"
              >
                <CupSoda className="h-5 w-5" />
              </div>

              <h3 className="font-heading text-xl font-bold text-neutral-950">
                Sublimation Bottles & Mugs
              </h3>
            </div>

            <CareList items={drinkwareCare} />
          </article>
        </div>
      </div>
    </section>
  );
}
