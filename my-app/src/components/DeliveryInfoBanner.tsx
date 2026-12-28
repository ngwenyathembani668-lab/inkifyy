
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  PackageCheck,
  Truck,
} from "lucide-react";

export default function DeliveryInfoBanner() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Handover &amp; Helpful Links
          </p>

          <h2 className="mt-2 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl">
            Collection, Delivery &amp; Pre-Order Checks
          </h2>

          <p className="mt-3 font-sans text-neutral-600">
            Whether you are picking up locally or arranging courier delivery,
            here is what to expect after confirming your order.
          </p>
        </div>

        {/* Information and Navigation Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Local Collection */}
          <article className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-950 text-white">
                <PackageCheck
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold text-neutral-950">
                Scheduled Order Collection
              </h3>

              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-700">
                Once your printed items pass our post-press inspection, we
                message you on WhatsApp with collection details and operating
                hours.
              </p>
            </div>
          </article>

          {/* Nationwide Courier Delivery */}
          <article className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-white">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold text-neutral-950">
                Nationwide Courier Dispatch
              </h3>

              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-700">
                Need your order shipped? We quote courier delivery based on
                parcel weight and your town or city across South Africa before
                dispatch.
              </p>
            </div>
          </article>

          {/* Artwork and Product Quick Links */}
          <article className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-950 text-white">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold text-neutral-950">
                Check File Rules Before Sending
              </h3>

              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-700">
                Make sure your logo or design is exported at 300 DPI and learn
                how to send files as a WhatsApp Document so image quality
                stays sharp.
              </p>
            </div>

            <div className="mt-5 border-t border-neutral-200 pt-4">
              <Link
                href="/guidelines"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-950 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
              >
                View Artwork Guidelines
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
