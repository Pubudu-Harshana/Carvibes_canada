"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  WHATSAPP_NUMBER,
} from "@/data/products";
import FooterWordmark from "@/components/FooterWordmark";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/#about" },
];

const SUPPORT_LINKS = [
  { label: "Why CarVibes", href: "/#why-us" },
  { label: "Contact Us", href: "/#contact" },
  { label: CONTACT_PHONE_DISPLAY, href: CONTACT_PHONE_HREF, external: true },
];

function subscribeYear() {
  return () => {};
}

function getClientYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return 2026;
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });

  const currentYear = useSyncExternalStore(
    subscribeYear,
    getClientYear,
    getServerYear
  );

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasRevealed(true);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleFooterMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(nx * -18),
      y: Math.round(ny * -10),
    });
  };

  const handleFooterMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleCtaMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setMagnetic({
      x: Math.max(-10, Math.min(10, dx * 0.28)),
      y: Math.max(-8, Math.min(8, dy * 0.28)),
    });
  };

  const handleCtaMouseLeave = () => {
    setMagnetic({ x: 0, y: 0 });
  };

  const bookingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello CarVibes Canada! I would like to book a detail."
  )}`;

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleFooterMouseMove}
      onMouseLeave={handleFooterMouseLeave}
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] text-white"
    >
      {/* Top Content Area */}
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-10 sm:px-8 lg:pt-20 lg:pb-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SECTION: Official Logo + Social Icons */}
          <div
            className={`lg:col-span-3 transition-all duration-700 ease-out ${
              hasRevealed
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/carvibes canada white logo.png"
                alt="CarVibes Canada"
                width={1610}
                height={424}
                unoptimized
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            <div className="mt-7 flex items-center gap-5">
              <Link
                href="/#contact"
                aria-label="CarVibes Canada on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:text-orange-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </Link>

              <Link
                href="/#contact"
                aria-label="CarVibes Canada on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:text-orange-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z" />
                </svg>
              </Link>

              <Link
                href="/#contact"
                aria-label="CarVibes Canada on TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 transition-all duration-300 hover:-translate-y-1 hover:text-orange-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* MIDDLE SECTION: EXPLORE & SUPPORT Columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:col-span-4">
            <div
              className={`transition-all delay-100 duration-700 ease-out ${
                hasRevealed
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <h3 className="text-xs font-bold tracking-[0.22em] text-orange-500 uppercase">
                Explore
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm font-medium text-zinc-200">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="relative inline-block py-0.5 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-orange-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`transition-all delay-200 duration-700 ease-out ${
                hasRevealed
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <h3 className="text-xs font-bold tracking-[0.22em] text-orange-500 uppercase">
                Support
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm font-medium text-zinc-200">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        className="relative inline-block py-0.5 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-orange-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="relative inline-block py-0.5 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-orange-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT SECTION: Sports Car Visual + Magnetic Book a Detail CTA */}
          <div
            className={`relative flex min-h-[210px] items-end justify-end overflow-hidden sm:min-h-[240px] lg:col-span-5 transition-all delay-200 duration-1000 ease-out ${
              hasRevealed
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            {/* Sports Car with mouse-follow parallax & seamless CSS gradient masks */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-end will-change-transform transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.06)`,
              }}
            >
              <Image
                src="/footer-car.jpg"
                alt="Luxury matte-black sports car rear view with orange taillights"
                width={900}
                height={506}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-full w-full object-cover object-right [mask-image:linear-gradient(to_right,transparent_0%,black_32%,black_94%,transparent_100%)] opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />
            </div>

            {/* Magnetic "Book a Detail" CTA */}
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleCtaMouseMove}
              onMouseLeave={handleCtaMouseLeave}
              style={{
                transform: `translate3d(${magnetic.x}px, ${magnetic.y}px, 0)`,
              }}
              className="relative z-10 mb-3 mr-1 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-600/25 transition-[background-color,box-shadow] duration-200 hover:bg-orange-400 hover:shadow-orange-500/40"
            >
              <span>Book a Detail</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* COPYRIGHT DIVIDER & LEGAL ROW */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-zinc-400 sm:flex-row">
          <p>© {currentYear} CarVibes Canada. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/#contact"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/#contact"
              className="transition-colors hover:text-white"
            >
              Terms of Use
            </Link>
            <a
              href="https://infavour.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-orange-400"
            >
              Design by Infavour Solutions
            </a>
          </div>
        </div>
      </div>

      {/* SIGNATURE FULL-WIDTH ANIMATED CARVIBES WORDMARK */}
      <FooterWordmark isVisible={isVisible} hasRevealed={hasRevealed} />
    </footer>
  );
}
