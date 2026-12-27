
import {
  Shirt,
  Layers,
  HardHat,
  CupSoda,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const services = [
  {
    title: "T-Shirt Branding",
    tag: "Apparel",
    placeholder: "T-Shirt Mockup",
    description:
      "Vibrant, breathable full-colour prints infused directly into polyester and poly-cotton blend t-shirts—no heavy vinyl feel or cracking.",
    icon: Shirt,
    message:
      "Hi Inkify Digital Solutions! I'd like to enquire about custom T-Shirt branding.",
  },
  {
    title: "Custom Hoodies",
    tag: "Winter & Streetwear",
    placeholder: "Hoodie Mockup",
    description:
      "Custom branded pullover and zip hoodies for teams, brands, and events with crisp chest logos or bold back prints.",
    icon: Layers,
    message:
      "Hi Inkify Digital Solutions! I'd like to enquire about custom branded Hoodies.",
  },
  {
    title: "Branded Caps",
    tag: "Headwear",
    placeholder: "Cap Mockup",
    description:
      "High-definition sublimation printing on foam-front trucker caps and structured headwear for promotions and uniforms.",
    icon: HardHat,
    message:
      "Hi Inkify Digital Solutions! I'd like to enquire about branded Caps.",
  },
  {
    title: "Sublimation Bottles & Mugs",
    tag: "Drinkware",
    placeholder: "Bottle & Mug Mockup",
    description:
      "Wrap-around full-colour prints on polymer-coated water bottles, travel tumblers, and ceramic mugs built for daily use.",
    icon: CupSoda,
    message:
      "Hi Inkify Digital Solutions! I'd like to enquire about custom Sublimation Bottles & Mugs.",
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            What We Print
          </p>

          <h2
            id="services-heading"
            className="mt-2 font-heading text-3xl font-extrabold text-neutral-950 sm:text-4xl"
          >
            Custom Sublimation Solutions
          </h2>

          <p className="mt-3 font-sans text-neutral-600">
            Durable, full-colour branding tailored for workwear, events,
            schools, and everyday wear.
          </p>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-950"
              >
                {/* Category and Icon */}
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                    {service.tag}
                  </span>

                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    className="text-neutral-950 transition-colors group-hover:text-red-600"
                    aria-hidden="true"
                  />
                </div>

                {/* Visual Placeholder */}
                <div
                  role="img"
                  aria-label={`${service.placeholder} placeholder`}
                  className="flex h-48 items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50"
                >
                  <span className="text-center text-xs font-semibold uppercase tracking-widest text-neutral-600">
                    {service.placeholder}
                  </span>
                </div>

                {/* Product Information */}
                <div className="mt-5">
                  <h3 className="font-heading text-xl font-bold text-neutral-950">
                    {service.title}
                  </h3>

                  <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
                    {service.description}
                  </p>
                </div>

                {/* WhatsApp Action */}
                <a
                  href={getWhatsAppUrl(service.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${service.title} on WhatsApp`}
                  className="mt-auto inline-flex w-full items-center justify-between border-t border-neutral-200 pt-4 text-sm font-semibold text-neutral-950 transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                >
                  Enquire on WhatsApp

                  <MessageCircle
                    size={19}
                    className="text-emerald-700"
                    aria-hidden="true"
                  />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
