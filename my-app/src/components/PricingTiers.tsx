
import {
  CheckCircle2,
  MessageCircle,
  Info,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const pricingTiers = [
  {
    id: "small-team",
    badge: "10 – 24 Units",
    title: "Small Team Pack",
    pricing: "Custom Quoted per Order",
    subtitle:
      "Ideal for small businesses, startup crews, family events, and club committees.",
    features: [
      "Mix sizes (S to XXL+) within the same design",
      "Available across t-shirts, hoodies, caps, or bottles",
      "Digital placement preview sent before pressing",
      "Local collection or courier delivery arranged",
    ],
    buttonText: "Quote 10–24 Units on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for a Small Team Pack (10–24 units).",
    featured: false,
    buttonStyle:
      "bg-neutral-950 hover:bg-neutral-800 text-white",
    featureColor: "text-red-600",
    textColor: "text-neutral-700",
    headingColor: "text-neutral-950",
  },
  {
    id: "business-event",
    badge: "25 – 49 Units • Popular",
    title: "Business & Event Pack",
    pricing: "Volume Quote Tailored",
    subtitle:
      "Built for staff uniforms, church groups, tournaments, and brand activations.",
    features: [
      "Combine multiple product types (e.g., tees + caps)",
      "Front, back, or sleeve print placement options",
      "Digital layout confirmation prior to production",
      "Dedicated WhatsApp order coordination",
    ],
    buttonText: "Quote 25–49 Units on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for a Business & Event Pack (25–49 units).",
    featured: true,
    buttonStyle:
      "bg-[#13823c] hover:bg-[#0f6b31] text-white",
    featureColor: "text-red-400",
    textColor: "text-neutral-300",
    headingColor: "text-white",
  },
  {
    id: "corporate-school",
    badge: "50+ Units",
    title: "Corporate & School Run",
    pricing: "Custom Bulk Proposal",
    subtitle:
      "Suited for schools, sports days, corporate rollouts, and large community events.",
    features: [
      "Structured batch scheduling for larger quantities",
      "Consistent colour matching across the full run",
      "Pre-production layout review on WhatsApp",
      "Nationwide courier dispatch or scheduled pickup",
    ],
    buttonText: "Quote 50+ Units on WhatsApp",
    whatsappMessage:
      "Hi Inkify Digital Solutions! I'd like a quote for a Corporate & School Run (50+ units).",
    featured: false,
    buttonStyle:
      "bg-neutral-950 hover:bg-neutral-800 text-white",
    featureColor: "text-red-600",
    textColor: "text-neutral-700",
    headingColor: "text-neutral-950",
  },
];

export default function PricingTiers() {
  return (
    <section className="bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">

        {/* Section Header */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Order Volume Tiers
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 mt-2 font-heading">
            Select Your Estimated Quantity Tier
          </h2>

          <p className="text-neutral-600 max-w-2xl mx-auto mt-3 leading-relaxed font-sans">
            Every bulk quote is calculated based on your chosen blanks,
            print placements, and total quantity. Pick the tier closest
            to your order size to request a breakdown.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 items-stretch">
          {pricingTiers.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-3xl p-8 flex flex-col justify-between ${
                tier.featured
                  ? "bg-neutral-950 text-white border-2 border-neutral-950 shadow-md"
                  : "bg-white border border-neutral-200"
              }`}
            >
              <div>
                {/* Tier Badge */}
                <span
                  className={`inline-flex text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full self-start ${
                    tier.featured
                      ? "text-white bg-red-600"
                      : "text-red-700 bg-red-50"
                  }`}
                >
                  {tier.badge}
                </span>

                {/* Tier Details */}
                <h3
                  className={`text-2xl font-extrabold mt-6 font-heading ${tier.headingColor}`}
                >
                  {tier.title}
                </h3>

                <p
                  className={`text-2xl font-heading font-extrabold mt-4 ${tier.headingColor}`}
                >
                  {tier.pricing}
                </p>

                <p
                  className={`text-sm mt-3 leading-relaxed font-sans ${tier.textColor}`}
                >
                  {tier.subtitle}
                </p>

                {/* Included Features */}
                <ul className={`mt-6 space-y-3 text-sm font-sans ${tier.textColor}`}>
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${tier.featureColor}`}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={getWhatsAppUrl(tier.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 ${tier.buttonStyle}`}
                aria-label={`Request a quote for ${tier.title} on WhatsApp`}
              >
                <MessageCircle
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                />
                <span>{tier.buttonText}</span>
              </a>
            </article>
          ))}
        </div>

        {/* Transparent Quote Disclaimer */}
        <div className="mt-10 bg-white border border-neutral-200 rounded-2xl p-5 flex items-start gap-3.5 text-sm text-neutral-700 font-sans">
          <Info
            className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />

          <p className="leading-relaxed">
            Need fewer than 10 units? We also accept single and
            small-batch orders with no strict minimum quantity—message
            us on WhatsApp with what you need.
          </p>
        </div>

      </div>
    </section>
  );
}
