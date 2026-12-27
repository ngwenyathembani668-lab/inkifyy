
import {
  ShieldCheck,
  Palette,
  Clock,
  Layers,
} from "lucide-react";

const benefits = [
  {
    title: "No Peeling or Cracking",
    description:
      "Because the dye bonds inside polyester fibres and coated surfaces, prints stay smooth and resist flaking after regular washing.",
    icon: ShieldCheck,
  },
  {
    title: "Full-Colour Detail",
    description:
      "Ideal for detailed company logos, gradients, and multi-colour artwork without charging extra per ink colour.",
    icon: Palette,
  },
  {
    title: "Dependable Turnaround",
    description:
      "Streamlined digital press workflow built to meet deadlines for events, launches, and team uniforms.",
    icon: Clock,
  },
  {
    title: "Single Pieces to Bulk",
    description:
      "Order a single custom gift or scale up to bulk corporate and school runs with tiered volume pricing.",
    icon: Layers,
  },
];

export default function SublimationBenefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="border-b border-neutral-800 bg-neutral-950 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-red-400">
            The Inkify Advantage
          </p>

          <h2
            id="benefits-heading"
            className="mt-2 font-heading text-3xl font-extrabold text-white sm:text-4xl"
          >
            Why Sublimation Printing?
          </h2>

          <p className="mt-3 font-sans leading-relaxed text-neutral-300">
            Unlike surface vinyl stickers that sit on top of fabric,
            sublimation infuses ink directly into the material for
            a smooth, durable finish.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition-colors hover:border-red-500/50"
              >
                {/* Icon Badge */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/30 bg-red-600/15 text-red-400">
                  <Icon
                    size={24}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                {/* Benefit Information */}
                <h3 className="mt-5 font-heading text-xl font-bold text-white">
                  {benefit.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-300">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Sublimation Science Note */}
        <div className="mt-10 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-600/15 text-red-400">
              <Palette size={24} aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                The Science Behind Sublimation
              </h3>

              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-300">
                During heat pressing, solid sublimation dye changes
                directly into gas and bonds with compatible polyester
                fibres or specially polymer-coated surfaces. Because
                the colour becomes part of the material rather than
                sitting on top like a typical vinyl transfer, the
                finished print has a smooth feel and resists the
                peeling and cracking associated with surface-applied
                designs.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
