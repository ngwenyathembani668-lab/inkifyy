
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";

export default function WorkHero() {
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
              Our Work
            </li>
          </ol>
        </nav>

        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-red-600">
          Print Showcase &amp; Placements
        </p>

        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
          Sublimation Print Layouts &amp; Capabilities
        </h1>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-neutral-600 sm:text-lg">
          Explore sample print placements across custom t-shirts, hoodies,
          caps, and sublimation drinkware. See how your logo or full-colour
          artwork can be positioned before ordering.
        </p>

        <div className="mt-6 inline-flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 font-sans text-xs text-neutral-700 sm:items-center sm:text-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-red-600 sm:mt-0"
            aria-hidden="true"
          />
          <p>
            Sample placement previews are shown below while we update our
            latest print studio photography.
          </p>
        </div>
      </div>
    </section>
  );
}
