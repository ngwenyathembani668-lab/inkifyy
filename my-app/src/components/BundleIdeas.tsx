
import {
  Briefcase,
  CalendarDays,
  Trophy,
  Check,
  MessageCircle,
} from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

const bundles = [
  {
    id: "staff-uniform",
    category: "Business & Retail",
    title: "Staff Uniform Starter",
    description:
      "Keep front-of-house, field, and warehouse teams looking consistent across warm and cool weather.",
    icon: Briefcase,
    items: [
      "Sublimation T-Shirts (Front & Back Logo)",
      "Branded Hoodies for Cooler Shifts",
      "Matching Foam-Front Caps",
    ],
    message:
      "Hi Inkify Digital Solutions! I'd like a quote for a Staff Uniform combo (T-Shirts, Hoodies & Caps).",
  },
  {
    id: "event-promo",
    category: "Promotions & Launches",
    title: "Event & Promo Crew Pack",
    description:
      "Practical branded gear for promoters, church conferences, community days, and brand activations.",
    icon: CalendarDays,
    items: [
      "Full-Colour Event T-Shirts",
      "Branded Caps for Outdoor Visibility",
      "Sublimation Water Bottles or Mugs",
    ],
    message:
      "Hi Inkify Digital Solutions! I'd like a quote for an Event & Promo combo (T-Shirts, Caps & Bottles/Mugs).",
  },
  {
    id: "team-hydration",
    category: "Schools & Clubs",
    title: "Team & Hydration Pack",
    description:
      "Coordinated teamwear and reusable drinkware for sports days, tournaments, and student groups.",
    icon: Trophy,
    items: [
      "Breathable Polyester Team T-Shirts",
      "Custom Warm-Up Hoodies",
      "Personalised Sublimation Water Bottles",
    ],
    message:
      "Hi Inkify Digital Solutions! I'd like a quote for a Team & Hydration combo (T-Shirts, Hoodies & Bottles).",
  },
];

export default function BundleIdeas() {
  return (
    <section className="bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">

        {/* Section Header */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Mix &amp; Match Ideas
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 mt-2 font-heading">
            Popular Multi-Item Combinations
          </h2>

          <p className="text-neutral-600 max-w-2xl mt-3 leading-relaxed font-sans">
            Need more than one product type for your team or event?
            Combine apparel and drinkware in a single order—customised
            to your exact quantities.
          </p>
        </div>

        {/* Bundle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {bundles.map((bundle) => {
            const Icon = bundle.icon;

            return (
              <article
                key={bundle.id}
                className="bg-neutral-50 border border-neutral-200 hover:border-neutral-950 transition-colors rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center gap-3">
                    <Icon
                      className="w-6 h-6 text-red-600 shrink-0"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                      {bundle.category}
                    </p>
                  </div>

                  {/* Bundle Information */}
                  <h3 className="text-xl font-extrabold text-neutral-950 mt-6 font-heading">
                    {bundle.title}
                  </h3>

                  <p className="text-sm text-neutral-700 mt-3 leading-relaxed font-sans">
                    {bundle.description}
                  </p>

                  {/* Included Items */}
                  <div className="mt-5">
                    <p className="text-sm font-bold text-neutral-950 mb-3 font-sans">
                      Suggested Items
                    </p>

                    <ul className="space-y-2.5 text-sm text-neutral-800 font-sans">
                      {bundle.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5"
                        >
                          <Check
                            className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />

                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* WhatsApp Enquiry */}
                <div className="mt-8 pt-4 border-t border-neutral-200">
                  <a
                    href={getWhatsAppUrl(bundle.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about the ${bundle.title} combination on WhatsApp`}
                    className="inline-flex items-center justify-between w-full text-sm font-semibold text-neutral-950 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 rounded-sm"
                  >
                    <span>Enquire About This Combo</span>

                    <MessageCircle
                      className="w-5 h-5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
