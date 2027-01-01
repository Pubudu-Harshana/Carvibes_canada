"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Phone, ShoppingBag, Sun, X } from "lucide-react";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/#about" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { totalItems, openCart } = useCart();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const updateProgress = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(
        Math.min(100, Math.max(0, (window.scrollY / max) * 100))
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-[#070709]/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo: CarVibes Canada (auto-swaps for Light/Dark) */}
        <Link
          href="/"
          className="group flex items-center focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src={
              theme === "light"
                ? "/carvibes canada logo.png"
                : "/carvibes canada white logo.png"
            }
            alt="CarVibes Canada Logo"
            width={1610}
            height={424}
            priority
            unoptimized
            className="h-11 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href === "/products" && pathname.startsWith("/products");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-900/5 text-zinc-950 dark:bg-white/10 dark:text-white"
                    : "text-zinc-600 hover:bg-zinc-900/5 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-700 transition hover:border-orange-500/50 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-orange-400"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={CONTACT_PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm font-medium text-zinc-800 transition hover:border-orange-500/50 hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-orange-500" />
            <span>{CONTACT_PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open order cart"
            className="relative inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-orange-500/50 hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <ShoppingBag className="h-4 w-4 text-orange-500 dark:text-orange-400" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-orange-600 px-1.5 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition hover:bg-orange-500"
          >
            Explore Products
          </Link>
        </div>

        {/* Mobile Theme, Cart & Menu Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 p-2.5 text-zinc-700 transition dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open order cart"
            className="relative inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 p-2.5 text-zinc-800 transition dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
          >
            <ShoppingBag className="h-5 w-5 text-orange-500 dark:text-orange-400" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-orange-600 px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 p-2.5 text-zinc-800 transition dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-5 dark:border-white/10 dark:bg-[#0b0b0f] md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : link.href === "/products" && pathname.startsWith("/products");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "border border-orange-500/30 bg-orange-500/10 text-orange-600 dark:bg-orange-600/15 dark:text-white"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-zinc-200 pt-4 dark:border-white/10">
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-900 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              <Phone className="h-4 w-4 text-orange-500" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Explore Our Products
            </Link>
          </div>
        </div>
      )}

      {/* Scroll-Linked Orange Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
