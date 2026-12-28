
import Link from "next/link";
import { ChevronRight, CheckCircle2 } from "lucide-react";

const productHighlights = [
  "Full-Colour Sublimation",
  "Single & Bulk Quantities",
  "Artwork Check Before Print",
];

export default function ProductsHero() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-sans text-neutral-600">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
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
              Products &amp; Services
            </li>
          </ol>
        </nav>

        <div className="mt-6">
          <p className="font-sans text-xs font-bold uppercase tracking-wider text-red-600">
            Our Sublimation Catalogue
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Custom Printed Apparel &amp; Drinkware
          </h1>

          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-neutral-600 sm:text-lg">
            Explore our core sublimation printing range below. Every item is
            pressed with vibrant, fade-resistant dye—whether you need a single
            custom piece or a bulk run for your team.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-medium text-neutral-800">
            {productHighlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-red-600"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
