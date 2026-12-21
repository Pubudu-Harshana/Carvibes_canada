"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUpRight } from "lucide-react";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  PRODUCT_CATEGORIES,
} from "@/data/products";
import { useTheme } from "@/context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-100 text-zinc-600 transition-colors dark:border-white/10 dark:bg-[#050507] dark:text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src={
                  theme === "light"
                    ? "/carvibes canada logo.png"
                    : "/carvibes canada white logo.png"
                }
                alt="CarVibes Canada Logo"
                width={200}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              One Brand. Complete Automotive Solutions. Delivering quality
              automotive care products and empowering automotive professionals
              across Canada.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                Get in Touch With Our Team
              </p>
              <a
                href={CONTACT_PHONE_HREF}
                className="mt-2 inline-flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base font-semibold text-zinc-900 shadow-xs transition hover:border-orange-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-orange-500" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest text-zinc-900 uppercase dark:text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-zinc-950 dark:hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-zinc-950 dark:hover:text-white"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="transition hover:text-zinc-950 dark:hover:text-white"
                >
                  About CarVibes
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-us"
                  className="transition hover:text-zinc-950 dark:hover:text-white"
                >
                  Why CarVibes Canada
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="transition hover:text-zinc-950 dark:hover:text-white"
                >
                  Contact Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Products Categories */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-widest text-zinc-900 uppercase dark:text-white">
                Our Products — Product Categories
              </h3>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 transition hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300"
              >
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PRODUCT_CATEGORIES.map((category) => (
                <Link
                  key={category.number}
                  href={`/products?category=${category.number}`}
                  className="group rounded-xl border border-zinc-200 bg-white p-4 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-white/[0.02] dark:hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-orange-500">
                      {category.number}.
                    </span>
                    <h4 className="text-sm font-semibold text-zinc-900 transition group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                      {category.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {category.items.map((item) => item.name).join(" • ")}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 dark:border-white/10 sm:flex-row">
          <p>© 2026 CarVibes Canada. All rights reserved.</p>
          <p>
            Design and developed by{" "}
            <a
              href="https://infavour.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-700 transition hover:text-orange-600 dark:text-zinc-300 dark:hover:text-orange-400"
            >
              Infavour Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
