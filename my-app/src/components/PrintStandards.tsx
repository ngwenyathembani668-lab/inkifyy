
import {
  Eye,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const qualityChecks = [
  {
    title: "Pre-Press Artwork Review",
    description:
      "Before printing begins, we check your file resolution and confirm print dimensions and placement with you on WhatsApp.",
    icon: Eye,
    iconStyle: "bg-red-50 text-red-600",
  },
  {
    title: "Calibrated Heat & Pressure",
    description:
      "Each garment or coated bottle is pressed using temperature and time settings suited to its specific fabric or polymer surface.",
    icon: SlidersHorizontal,
    iconStyle: "bg-neutral-950 text-white",
  },
  {
    title: "Post-Press Finish Check",
    description:
      "We inspect finished items for clean alignment, crisp edges, and even colour transfer before packing them for collection or courier.",
    icon: Sparkles,
    iconStyle: "bg-red-50 text-red-600",
  },
];

export default function PrintStandards() {
  return (
    <section className="border-t border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <header>
          <p className="font-sans text-xs font-bold uppercase tracking-wider text-red-600">
            Our Workshop Process
          </p>

          <h2 className="mt-2 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl">
            What We Check Before &amp; After Pressing
          </h2>

          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-neutral-600">
            Every custom print goes through practical quality checks to help
            ensure your logo, text, and colours transfer cleanly.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {qualityChecks.map((check) => {
            const Icon = check.icon;

            return (
              <article
                key={check.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${check.iconStyle}`}
                >
                  <Icon
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 font-heading text-lg font-bold text-neutral-950">
                  {check.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-700">
                  {check.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
