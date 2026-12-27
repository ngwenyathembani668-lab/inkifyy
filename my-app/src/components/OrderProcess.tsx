
import Link from "next/link";
import {
  MousePointerClick,
  MessageSquarePlus,
  PackageCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    label: "Step One",
    title: "Choose Your Items",
    description:
      "Pick from our sublimation t-shirts, hoodies, caps, or drinkware and let us know your estimated quantity and sizes.",
    icon: MousePointerClick,
  },
  {
    number: "02",
    label: "Step Two",
    title: "Send Artwork on WhatsApp",
    description:
      "Share your logo, text, or print idea directly in WhatsApp. We’ll confirm print placement and send your quote before starting.",
    icon: MessageSquarePlus,
  },
  {
    number: "03",
    label: "Step Three",
    title: "We Print & Deliver",
    description:
      "Once approved, we press your order with care and notify you as soon as it’s ready for local collection or courier dispatch.",
    icon: PackageCheck,
  },
];

export default function OrderProcess() {
  return (
    <section
      id="order-process"
      aria-labelledby="order-process-heading"
      className="border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            How It Works
          </p>

          <h2
            id="order-process-heading"
            className="mt-2 font-heading text-3xl font-extrabold text-neutral-950 sm:text-4xl"
          >
            From Idea to Branded Product in 3 Steps
          </h2>

          <p className="mt-3 font-sans leading-relaxed text-neutral-600">
            No complicated online checkout. Chat directly with our
            team on WhatsApp to confirm your design, sizing, and
            delivery details.
          </p>
        </div>

        {/* Three-Step Process */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-8 transition-colors hover:border-neutral-950"
              >
                {/* Step Number and Label */}
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 font-heading text-lg font-extrabold text-white">
                    {step.number}
                  </div>

                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                    {step.label}
                  </span>
                </div>

                {/* Step Icon */}
                <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-neutral-950 shadow-sm">
                  <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                </div>

                {/* Step Information */}
                <h3 className="mt-5 font-heading text-xl font-bold text-neutral-950">
                  {step.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Artwork Guidelines Link */}
        <div className="mt-12 text-center">
          <Link
            href="/guidelines"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
          >
            Not sure what file format to send? View our Artwork Guidelines

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
