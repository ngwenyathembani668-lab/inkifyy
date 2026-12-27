
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

import { getWhatsAppUrl } from "@/lib/whatsapp";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Bulk Packages", href: "/packages" },
  { label: "Our Work", href: "/work" },
  { label: "Artwork & FAQ", href: "/guidelines" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Custom T-Shirt Branding", href: "/products#tshirts" },
  { label: "Sublimation Hoodies", href: "/products#hoodies" },
  { label: "Branded Caps & Headwear", href: "/products#caps" },
  { label: "Sublimation Bottles & Mugs", href: "/products#bottles" },
  { label: "Corporate & Event Merch", href: "/packages" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/YOUR_USERNAME",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/YOUR_PAGE",
    Icon: FaFacebookF,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@YOUR_USERNAME",
    Icon: FaTiktok,
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      {/* Conversion Banner */}
      <div className="border-b border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              Fast Turnaround • Single & Bulk Orders
            </p>

            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to bring your brand to life?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
              From custom apparel to branded merchandise, let&apos;s create
              something that makes your brand stand out.
            </p>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-red-600 px-6 py-4 text-sm font-bold text-white transition-colors duration-300 hover:bg-red-700"
          >
            <FaWhatsapp size={19} />
            Start Your Order on WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand & Social Links */}
          <div>
            <Link
              href="/"
              aria-label="Inkify Digital Solutions home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white font-heading text-2xl font-extrabold text-neutral-950">
                I
              </span>

              <span className="flex flex-col">
                <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                  INKIFY<span className="text-red-600">.</span>
                </span>

                <span className="text-xs font-medium tracking-[0.15em] text-neutral-400">
                  Digital Solutions
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-400">
              Specialists in vibrant, fade-resistant sublimation printing
              for businesses, events, schools, and custom apparel brands.
              We bring your ideas to life through quality custom printing.
            </p>

            {/* Social Media */}
            <div className="mt-7">
              <h3 className="mb-4 font-heading text-sm font-bold text-white">
                Follow Inkify
              </h3>

              <div className="flex items-center gap-3">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Inkify on ${label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 transition-all duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                ))}

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact Inkify on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 transition-all duration-300 hover:border-emerald-800 hover:bg-emerald-800 hover:text-white"
                >
                  <FaWhatsapp size={19} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="mb-6 font-heading text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors duration-300 hover:text-red-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-6 font-heading text-base font-bold text-white">
              Our Services
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors duration-300 hover:text-red-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 font-heading text-base font-bold text-white">
              Get In Touch
            </h3>

            <ul className="space-y-5">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3"
                >
                  <FaWhatsapp
                    size={19}
                    className="mt-0.5 shrink-0 text-red-500 transition-colors group-hover:text-white"
                  />

                  <span>
                    <span className="block text-sm font-semibold text-white">
                      WhatsApp Direct Order Line
                    </span>
                    <span className="mt-1 block text-xs text-neutral-400 transition-colors group-hover:text-red-500">
                      Chat with our team
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:orders@inkifydigital.co.za"
                  className="group flex items-start gap-3"
                >
                  <Mail
                    size={18}
                    className="mt-0.5 shrink-0 text-red-500"
                  />

                  <span>
                    <span className="block text-sm font-semibold text-white">
                      Email Us
                    </span>
                    <span className="mt-1 block break-all text-xs text-neutral-400 transition-colors group-hover:text-red-500">
                      orders@inkifydigital.co.za
                    </span>
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock
                  size={18}
                  className="mt-0.5 shrink-0 text-red-500"
                />

                <span>
                  <span className="block text-sm font-semibold text-white">
                    Business Hours
                  </span>
                  <span className="mt-1 block text-xs leading-6 text-neutral-400">
                    Mon – Fri: 08:00 – 17:00
                    <br />
                    Sat: 09:00 – 13:00
                  </span>
                </span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-red-500"
                />

                <span>
                  <span className="block text-sm font-semibold text-white">
                    Delivery & Collection
                  </span>
                  <span className="mt-1 block text-xs leading-6 text-neutral-400">
                    Nationwide Delivery
                    <br />
                    Local Collection Available
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 text-center sm:px-8 md:flex-row md:text-left lg:px-10">
          <p className="text-xs text-neutral-400">
            © 2026 Inkify Digital Solutions. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              href="/privacy-policy"
              className="text-xs text-neutral-400 transition-colors hover:text-red-500"
            >
              Privacy Policy (POPIA / GDPR)
            </Link>

            <Link
              href="/guidelines"
              className="text-xs text-neutral-400 transition-colors hover:text-red-500"
            >
              Artwork & Order Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
