
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";

const quickSpecs = [
  "300 DPI Recommended",
  "PNG, PDF & Vector Files",
  "Pre-Print Layout Check",
];

export default function GuidelinesHero() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                href="/"
                className="text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight
                className="h-4 w-4 text-neutral-600"
                aria-hidden="true"
              />
            </li>

            <li
              aria-current="page"
              className="font-semibold text-neutral-950"
            >
              Artwork Guidelines &amp; FAQ
            </li>
          </ol>
        </nav>

        <p className="mt-6 font-sans text-xs font-bold uppercase tracking-wider text-red-600">
          Print Preparation &amp; Order Info
        </p>

        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
          Artwork Guidelines &amp; Frequently Asked Questions
        </h1>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-neutral-600 sm:text-lg">
          Follow our simple file setup tips below before sending your artwork
          on WhatsApp, or browse answers to common questions about ordering,
          care, and delivery.
        </p>

        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-medium text-neutral-800">
          {quickSpecs.map((spec) => (
            <li key={spec} className="inline-flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
