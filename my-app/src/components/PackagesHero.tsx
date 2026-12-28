
import Link from "next/link";
import { ChevronRight, CheckCircle2 } from "lucide-react";

export default function PackagesHero() {
  const features = [
    "Custom Volume Quotes",
    "Mixed Sizes Supported",
    "Layout Confirmation Before Print",
  ];

  return (
    <section className="bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm font-sans">
            <li>
              <Link
                href="/"
                className="text-neutral-600 hover:text-neutral-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 rounded-sm"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight
                className="w-4 h-4 text-neutral-600"
              />
            </li>

            <li
              aria-current="page"
              className="font-semibold text-neutral-950"
            >
              Bulk Packages
            </li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Volume &amp; Corporate Orders
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-950 mt-2 tracking-tight font-heading">
            Bulk &amp; Event Branding Packages
          </h1>

          <p className="text-neutral-600 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed font-sans">
            Ordering branded apparel or drinkware for a business,
            school, club, or event? Explore our quantity tiers below
            and request a custom quote tailored to your exact item
            list and print placements.
          </p>

          {/* Quick-Spec Features */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm font-medium text-neutral-800 font-sans">
            {features.map((feature) => (
              <li
                key={feature}
                className="inline-flex items-center gap-2"
              >
                <CheckCircle2
                  className="w-4 h-4 text-red-600 shrink-0"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
