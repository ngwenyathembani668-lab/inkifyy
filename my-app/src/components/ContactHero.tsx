
import Link from "next/link";
import { ChevronRight, CheckCircle2 } from "lucide-react";

const quickSpecs = [
  "WhatsApp Direct Quotes",
  "Single & Bulk Orders",
  "Nationwide Courier & Collection",
];

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-sans text-sm">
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
              />
            </li>

            <li>
              <span
                aria-current="page"
                className="font-semibold text-neutral-950"
              >
                Contact & Quote
              </span>
            </li>
          </ol>
        </nav>

        {/* Contact Page Introduction */}
        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Get In Touch
          </p>

          <h1
            id="contact-heading"
            className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl"
          >
            Contact Inkify Digital Solutions
          </h1>

          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-neutral-600 sm:text-lg">
            Have a question or ready to request a quote? Message our
            print team directly on WhatsApp or fill in the quote builder
            below to send your order details in one tap.
          </p>
        </div>

        {/* Quick-Spec Badges */}
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-medium text-neutral-800">
          {quickSpecs.map((spec) => (
            <li
              key={spec}
              className="flex items-center gap-2"
            >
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
