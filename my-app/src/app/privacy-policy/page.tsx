import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy (POPIA & GDPR) | Inkify Digital Solutions",
  description:
    "Learn how Inkify Digital Solutions protects your personal information, artwork files, and privacy under POPIA and GDPR.",
};

const policySections = [
  {
    title: "1. Who We Are",
    content: (
      <p>
        Inkify Digital Solutions is a custom sublimation printing business
        providing personalised and branded apparel and drinkware, including
        custom t-shirts, hoodies, caps, and printed bottles. We respect your
        privacy and are committed to handling your personal information
        responsibly in accordance with South Africa&apos;s Protection of
        Personal Information Act (POPIA) and applicable international data
        protection standards, including the European Union&apos;s General Data
        Protection Regulation (GDPR), where applicable.
      </p>
    ),
  },
  {
    title: "2. Information We Collect",
    content: (
      <>
        <p>
          This website does not require account registration and does not
          process online credit card payments. We receive personal information
          that you voluntarily provide when contacting us through WhatsApp or
          email to request a quote, discuss an order, or arrange delivery.
        </p>

        <p>
          Depending on your order, this information may include:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Your name and contact details, including your phone number.</li>
          <li>
            Your company, organisation, or school name, where relevant.
          </li>
          <li>
            Your delivery address or location details for collection and
            courier arrangements.
          </li>
          <li>
            Garment sizes, quantities, and sizing lists supplied for an order.
          </li>
          <li>
            Custom logos, designs, artwork files, and personal photographs
            submitted for printing.
          </li>
        </ul>

        <p>
          Please avoid sending sensitive personal information unless it is
          genuinely necessary for your order.
        </p>
      </>
    ),
  },
  {
    title: "3. Self-Hosted Fonts & Zero Third-Party Font Tracking",
    content: (
      <p>
        All typography files used on this website are self-hosted and served
        directly from our own web server. Visiting this website does not
        transmit your IP address or browser data to external font providers,
        such as Google Fonts CDNs, for the purpose of loading our website
        fonts. Our font delivery therefore does not rely on external font
        servers.
      </p>
    ),
  },
  {
    title: "4. WhatsApp Communications",
    content: (
      <>
        <p>
          Buttons labelled &quot;Quote on WhatsApp&quot; or &quot;Chat on
          WhatsApp&quot; redirect you to an external WhatsApp conversation.
          WhatsApp is operated by Meta. Clicking one of these links may open
          the WhatsApp application or website, where you can choose whether
          to start a conversation with us.
        </p>

        <p>
          If you initiate a chat, your phone number, messages, and any files
          you choose to send are processed through WhatsApp&apos;s platform.
          That processing is subject to WhatsApp&apos;s own privacy terms and
          policies, which are separate from this policy.
        </p>

        <p>
          Inkify Digital Solutions uses information received through these
          conversations solely to prepare quotes, communicate about your
          printing requirements, and fulfil your printing orders. We handle
          information received through WhatsApp in accordance with our
          confidentiality and data protection responsibilities.
        </p>

        <p>
          You can review WhatsApp&apos;s privacy information before sharing
          personal details through the platform.
        </p>

        <a
          href="https://www.whatsapp.com/legal/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex font-semibold text-neutral-950 underline decoration-red-600 underline-offset-4 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
        >
          Read WhatsApp&apos;s Privacy Policy
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </>
    ),
  },
  {
    title: "5. How We Use Your Information & Artwork Files",
    content: (
      <>
        <p>
          We use the information and files you provide only for legitimate
          operational purposes connected to your printing enquiry or order,
          including:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            Preparing accurate quotations and digital artwork placement
            previews.
          </li>
          <li>
            Producing, printing, and inspecting your custom t-shirts, hoodies,
            caps, and drinkware.
          </li>
          <li>
            Communicating about order progress and coordinating local
            collection or courier delivery.
          </li>
          <li>
            Keeping your submitted logos, designs, and personal photographs
            confidential and using them exclusively for the production of
            your order and related services you request.
          </li>
          <li>
            Maintaining necessary order and contact records for fulfilment
            and applicable business obligations.
          </li>
        </ul>

        <p>
          Your artwork and personal photographs are not sold or shared with
          unauthorised third parties. We do not sell or rent customer contact
          details. Where a service provider is genuinely required to assist
          with an order, information is limited to what is necessary for that
          service and should be handled under appropriate confidentiality
          and data protection safeguards.
        </p>

        <p>
          You should only submit artwork, photographs, and other materials
          that you own or are authorised to use.
        </p>
      </>
    ),
  },
  {
    title: "6. Data Retention & Security",
    content: (
      <>
        <p>
          We retain order records and artwork files only for as long as
          reasonably necessary to complete your order, support a reorder
          that you request, or meet applicable accounting and legal
          obligations.
        </p>

        <p>
          You may request deletion of your contact details and artwork files.
          We will assess and respond to your request, subject to any
          applicable legal, accounting, or legitimate record-keeping
          requirements that may require certain information to be retained.
        </p>

        <p>
          We take reasonable steps to protect personal information and
          customer artwork against unauthorised access, loss, misuse, or
          disclosure. No method of electronic storage or communication can
          be guaranteed to be completely secure, but we aim to handle
          information with appropriate care and confidentiality.
        </p>
      </>
    ),
  },
  {
    title: "7. Your Rights & Contact Details",
    content: (
      <>
        <p>
          Depending on your location and the data protection law that applies
          to your information, you may have the right to:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            Request access to the personal information we hold about you.
          </li>
          <li>
            Ask us to correct or update inaccurate or incomplete information.
          </li>
          <li>
            Request deletion of your personal information and submitted
            artwork files, subject to applicable legal retention obligations.
          </li>
          <li>
            Exercise other rights available to you under POPIA or GDPR,
            where applicable.
          </li>
        </ul>

        <p>
          To make a privacy request, ask a question about this policy, or
          request access, correction, or deletion of your contact details
          and artwork files, email us at:
        </p>

        <p>
          <a
            href="mailto:orders@inkifydigital.co.za"
            className="font-semibold text-neutral-950 underline decoration-red-600 underline-offset-4 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            orders@inkifydigital.co.za
          </a>
        </p>

        <p>
          Please describe your request clearly so that we can identify the
          relevant information and respond appropriately. We may need to
          verify your identity before acting on a request. We will handle
          requests within the timeframes required by applicable law.
        </p>

        <p>
          If you are not satisfied with how your personal information has
          been handled, you may also have the right to lodge a complaint
          with the relevant data protection authority.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      {/* Privacy Policy Header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-sm text-neutral-700">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                >
                  Home
                </Link>
              </li>

              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-neutral-600" />
              </li>

              <li aria-current="page" className="font-semibold text-neutral-950">
                Privacy Policy
              </li>
            </ol>
          </nav>

          <p className="mt-6 font-sans text-xs font-bold uppercase tracking-wider text-red-600">
            Legal &amp; Data Protection
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Privacy Policy
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 font-sans text-sm text-neutral-600">
            <ShieldCheck
              className="h-4 w-4 text-red-600"
              aria-hidden="true"
            />
            <span>
              Last Updated: December 2026 • POPIA &amp; GDPR Aligned
            </span>
          </div>
        </div>
      </header>

      {/* Policy Content */}
      <section className="bg-neutral-50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="space-y-8 rounded-3xl border border-neutral-200 bg-white p-6 leading-relaxed text-neutral-700 sm:p-8">
            {policySections.map((section) => (
              <section key={section.title} className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-neutral-950">
                  {section.title}
                </h2>

                <div className="space-y-4 font-sans text-sm sm:text-base">
                  {section.content}
                </div>
              </section>
            ))}
          </article>

          <p className="mt-6 text-center font-sans text-sm text-neutral-600">
            Thank you for trusting Inkify Digital Solutions with your
            information and custom printing requirements.
          </p>
        </div>
      </section>
    </main>
  );
}
