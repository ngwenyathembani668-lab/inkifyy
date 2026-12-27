
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Bulk Packages", href: "/packages" },
  { name: "Our Work", href: "/work" },
  { name: "Artwork & FAQ", href: "/guidelines" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = getWhatsAppUrl();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10"
        aria-label="Main navigation"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Inkify Digital Solutions - Home"
        >
          {/* Geometric Logo Mark */}
          <div className="flex h-11 w-11 items-center justify-center rounded-md bg-neutral-950 transition-colors duration-300 group-hover:bg-red-600">
            <span className="font-heading text-2xl font-extrabold text-white">
              I
            </span>
          </div>

          {/* Brand Wordmark */}
          <div className="flex flex-col">
            <span className="font-heading text-[21px] font-extrabold leading-tight tracking-tight text-neutral-950">
              INKIFY<span className="text-red-600">.</span>
            </span>

            <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.22em] text-neutral-600">
              Digital Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigationLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-3 text-[13px] transition-colors duration-200 ${
                  active
                    ? "font-bold text-neutral-950"
                    : "font-medium text-neutral-600 hover:text-neutral-950"
                }`}
              >
                {link.name}

                {/* Active Red Indicator */}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full bg-red-600 transition-transform duration-300 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop WhatsApp CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center justify-center gap-2 rounded-lg bg-neutral-950 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-neutral-800 lg:inline-flex"
        >
          <MessageCircle
            size={18}
            strokeWidth={2.2}
            className="text-emerald-700"
          />

          <span>Quote on WhatsApp</span>
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-neutral-950 transition-colors hover:bg-neutral-100 lg:hidden"
        >
          {isOpen ? (
            <X size={24} strokeWidth={2} />
          ) : (
            <Menu size={24} strokeWidth={2} />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-neutral-200 bg-white transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "max-h-150 opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8">
          {/* Mobile Navigation Links */}
          {navigationLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`flex items-center rounded-md border-l-[3px] px-4 py-3.5 text-sm transition-all duration-200 ${
                  active
                    ? "border-red-600 bg-neutral-100 font-bold text-neutral-950"
                    : "border-transparent font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Mobile WhatsApp CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            tabIndex={isOpen ? 0 : -1}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-950 px-5 py-4 text-sm font-bold text-white transition-colors duration-300 hover:bg-neutral-800"
          >
            <MessageCircle
              size={19}
              strokeWidth={2.2}
              className="text-emerald-700"
            />

            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
