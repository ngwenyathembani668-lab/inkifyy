
"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

const faqs = [
  {
    question: "Is there a minimum order quantity?",
    answer:
      "No—we accept single-item orders for custom gifts as well as bulk runs for businesses, schools, and events. Larger quantities qualify for tiered volume quotes.",
  },
  {
    question: "Can you print on dark or 100% cotton t-shirts?",
    answer:
      "Standard sublimation ink bonds permanently with white and light-coloured polyester or high-polyester blend fabrics (65%+ polyester). It does not show up clearly on dark fabrics or bond permanently to 100% cotton. Message us on WhatsApp so we can recommend the best blank garment for your design.",
  },
  {
    question: "How long does an order take to complete?",
    answer:
      "Turnaround time depends on your total quantity, blank stock availability, and print complexity. Once you share your item list and artwork on WhatsApp, we confirm an estimated completion date before you place your deposit.",
  },
  {
    question: "Can I bring my own blank t-shirts, hoodies, or bottles?",
    answer:
      "Yes, provided the items are sublimation-compatible (high-polyester light fabrics or polymer-coated drinkware). Send us a photo of the fabric care tag or product details on WhatsApp first so we can confirm compatibility before you drop them off.",
  },
  {
    question: "Will I see how my design looks before you print?",
    answer:
      "Yes. Before pressing begins, we share a digital layout preview on WhatsApp showing your logo placement and sizing so you can confirm everything looks right.",
  },
  {
    question: "Do you offer delivery or collection?",
    answer:
      "Both. Once your order passes our post-press inspection, you can collect directly or arrange courier delivery across South Africa.",
  },
];

export default function OrderFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const whatsappUrl = getWhatsAppUrl(
    "Hi Inkify Digital Solutions! I have a quick question about custom printing."
  );

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-neutral-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">
            Common Questions
          </p>

          <h2
            id="faq-heading"
            className="mt-2 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-sans text-neutral-600">
            Everything you need to know about minimum quantities, artwork
            approvals, turnaround times, and delivery.
          </p>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-base font-bold text-neutral-950 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600 sm:p-6"
                  >
                    <span>{faq.question}</span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-red-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={!isOpen}
                >
                  <div className="px-5 pb-5 font-sans text-sm leading-relaxed text-neutral-700 sm:px-6 sm:pb-6">
                    {faq.answer}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom WhatsApp Help Banner */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-neutral-800 bg-neutral-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-red-400">
              Still Have a Question?
            </p>

            <h3 className="mt-1 font-heading text-xl font-extrabold text-white sm:text-2xl">
              Ask Our Print Team Directly on WhatsApp
            </h3>

            <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-300">
              Not sure about file resolution, garment sizing, or deadlines?
              Send us a quick message.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#13823c] px-6 py-3.5 font-sans font-semibold text-white transition-colors hover:bg-[#0f6b31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label="Ask Inkify Digital Solutions a question on WhatsApp"
          >
            <MessageCircle
              className="h-5 w-5"
              aria-hidden="true"
            />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
