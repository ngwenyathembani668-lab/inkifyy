
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Mail,
  Clock,
  MapPin,
  Send,
} from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactQuoteSection() {
  // Controlled form state
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [product, setProduct] = useState("T-Shirt Branding");
  const [quantity, setQuantity] = useState("1–9 Units (Single / Small)");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");

  // Generate formatted WhatsApp message
  const formattedMessage = [
    "Hi Inkify Digital Solutions! I'd like to request a quote:",
    "",
    `• Name: ${name.trim() || "Not specified"}`,
    `• Company/Event: ${organization.trim() || "Individual"}`,
    `• Product: ${product}`,
    `• Quantity: ${quantity}`,
    `• Target Date/Area: ${deadline.trim() || "Flexible"}`,
    `• Notes: ${notes.trim() || "Will share artwork in chat"}`,
  ].join("\n");

  const quoteWhatsAppUrl = getWhatsAppUrl(formattedMessage);

  const directWhatsAppUrl = getWhatsAppUrl(
    "Hi Inkify Digital Solutions! I'd like to enquire about a custom printing order."
  );

  const inputClasses =
    "mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 font-sans text-sm text-neutral-950 placeholder:text-neutral-600 focus:border-neutral-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600";

  const labelClasses =
    "block font-sans text-sm font-semibold text-neutral-950";

  return (
    <section
      aria-label="Contact information and custom printing quote form"
      className="border-b border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">

          {/* Left Column: Direct Contact Channels */}
          <div className="space-y-6 lg:col-span-5">

            {/* Direct WhatsApp Card */}
            <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                Fastest Way to Reach Us
              </p>

              <h2 className="mt-2 font-heading text-2xl font-extrabold text-white">
                Chat Directly on WhatsApp
              </h2>

              <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-300">
                Already know what you need or ready to send your logo
                file? Start a direct WhatsApp conversation with our
                print team.
              </p>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#13823c] px-6 py-4 font-sans font-semibold text-white transition-colors hover:bg-[#0f6b31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Open WhatsApp Chat
              </a>
            </div>

            {/* Business Contact Information */}
            <div className="space-y-5 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-neutral-950">
                Business & Order Details
              </h3>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
                  aria-hidden="true"
                >
                  <Mail className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Email Enquiries
                  </p>

                  <a
                    href="mailto:orders@inkifydigital.co.za"
                    className="mt-1 inline-block font-sans text-sm font-semibold text-neutral-950 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-red-600"
                  >
                    orders@inkifydigital.co.za
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-950"
                  aria-hidden="true"
                >
                  <Clock className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Operating Hours
                  </p>

                  <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-700">
                    Mon – Fri: 08:00 – 17:00
                    <br />
                    Sat: 09:00 – 13:00
                  </p>
                </div>
              </div>

              {/* Service Area */}
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
                  aria-hidden="true"
                >
                  <MapPin className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Collection & Delivery
                  </p>

                  <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-700">
                    Local collection & nationwide courier delivery
                    across South Africa
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quote Form */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7 sm:lg:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                Prepare Your Quote
              </p>

              <h2 className="mt-1 font-heading text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                Send Your Order Specs to WhatsApp
              </h2>

              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
                Fill in the fields below to generate a structured quote
                request—clicking the button opens WhatsApp with your
                message ready to send.
              </p>
            </div>

            <form
              className="mt-6 space-y-5"
              onSubmit={(event) => event.preventDefault()}
            >
              {/* Row 1: Customer Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="client-name"
                    className={labelClasses}
                  >
                    Your Name
                  </label>

                  <input
                    id="client-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Thabo Mokoena"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-org"
                    className={labelClasses}
                  >
                    Company, School or Event (Optional)
                  </label>

                  <input
                    id="client-org"
                    name="organization"
                    type="text"
                    value={organization}
                    onChange={(event) =>
                      setOrganization(event.target.value)
                    }
                    placeholder="e.g. Apex Athletics Club"
                    className={inputClasses}
                  />
                </div>
              </div>

              {/* Row 2: Product and Quantity */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="product-type"
                    className={labelClasses}
                  >
                    Product Category
                  </label>

                  <select
                    id="product-type"
                    name="product"
                    value={product}
                    onChange={(event) => setProduct(event.target.value)}
                    className={inputClasses}
                  >
                    <option>T-Shirt Branding</option>
                    <option>Custom Hoodies</option>
                    <option>Branded Caps</option>
                    <option>Sublimation Bottles & Mugs</option>
                    <option>Mixed / Multiple Items</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="order-quantity"
                    className={labelClasses}
                  >
                    Estimated Quantity
                  </label>

                  <select
                    id="order-quantity"
                    name="quantity"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    className={inputClasses}
                  >
                    <option>1–9 Units (Single / Small)</option>
                    <option>10–24 Units (Small Team)</option>
                    <option>25–49 Units (Business / Event)</option>
                    <option>50+ Units (Bulk Run)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Target Date / Delivery Area */}
              <div>
                <label
                  htmlFor="target-date"
                  className={labelClasses}
                >
                  Target Date or Delivery Area (Optional)
                </label>

                <input
                  id="target-date"
                  name="deadline"
                  type="text"
                  value={deadline}
                  onChange={(event) => setDeadline(event.target.value)}
                  placeholder="e.g. Needed by 20 March • Courier to Johannesburg"
                  className={inputClasses}
                />
              </div>

              {/* Row 4: Print Notes */}
              <div>
                <label
                  htmlFor="print-notes"
                  className={labelClasses}
                >
                  Print Placement & Design Notes
                </label>

                <textarea
                  id="print-notes"
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="e.g. Left chest logo and full back print on white shirts..."
                  className={`${inputClasses} resize-y`}
                />
              </div>

              {/* WhatsApp Submit Action */}
              <div className="mt-6">
                <a
                  href={quoteWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#13823c] px-6 py-4 text-center font-sans text-base font-semibold text-white transition-colors hover:bg-[#0f6b31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                >
                  <Send className="h-5 w-5" aria-hidden="true" />
                  Send Formatted Quote on WhatsApp
                </a>

                {/* Privacy Notice */}
                <p className="mt-3 text-center font-sans text-xs leading-relaxed text-neutral-600">
                  By continuing to WhatsApp, you agree to our{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-neutral-950 underline underline-offset-2 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-600"
                  >
                    Privacy Policy
                  </Link>{" "}
                  regarding how we handle your enquiry and artwork files.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
