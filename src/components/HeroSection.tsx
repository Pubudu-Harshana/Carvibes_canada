"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FEATURED_LINES } from "@/data/products";
import { CornerTicks } from "@/components/MotorsportLines";

const HERO_SLIDES = [
  {
    id: "porsche-gt3rs",
    image: "/hero.png",
    mobileImage: "/hero-mobile-1.png",
    alt: "CarVibes Canada Porsche GT3 RS Studio Showcase",
  },
  {
    id: "teal-suv",
    image: "/hero-slide-2.jpg",
    mobileImage: "/hero-mobile-2.jpg",
    alt: "CarVibes Canada Teal Luxury Performance SUV Studio Showcase",
  },
  {
    id: "teal-coupe",
    image: "/hero-slide-3.jpg",
    mobileImage: "/hero-mobile-3.jpg",
    alt: "CarVibes Canada Teal Mid-Engine Supercar Studio Showcase",
  },
];

const CATEGORY_CARDS = [
  {
    ...FEATURED_LINES[0],
    image: "/categories/car-shampoo.jpg",
    Icon: Droplets,
  },
  {
    ...FEATURED_LINES[1],
    image: "/categories/interior-care.jpg",
    Icon: Sparkles,
  },
  {
    ...FEATURED_LINES[2],
    image: "/categories/exterior-care.jpg",
    Icon: Layers,
  },
  {
    ...FEATURED_LINES[3],
    image: "/categories/premium-coatings.jpg",
    Icon: ShieldCheck,
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const prevSlide = () => {
    setActiveSlide((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveSlide((i) => (i + 1) % HERO_SLIDES.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(nx * -14),
      y: Math.round(ny * -7),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#050505]"
    >
      {/* ==================== MOBILE-ONLY STACKED HERO (< 768px) ==================== */}
      <div className="w-full overflow-x-clip bg-gradient-to-b from-[#fde047] via-[#fb923c] to-[#d95807] pt-7 pb-6 md:hidden">
        <div
          className={`flex flex-col items-start px-4 transition-all duration-700 ease-out sm:px-5 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
        >
          {/* 1. Tagline */}
          <div className="flex items-center gap-2 text-[10px] font-black italic tracking-[0.11em] text-zinc-950 uppercase min-[390px]:text-[11px]">
            <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-[2.5px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block h-3 w-[4px] -skew-x-[22deg] bg-zinc-950"
                />
              ))}
            </span>
            <span>ONE BRAND. COMPLETE AUTOMOTIVE SOLUTIONS.</span>
          </div>

          {/* 2. Official CarVibes Canada Logo (~70% width) */}
          <div className="mt-4 w-[72%] max-w-[290px]">
            <Image
              src="/carvibes canada logo.png"
              alt="CarVibes Canada"
              width={1610}
              height={424}
              priority
              unoptimized
              className="h-auto w-full object-contain contrast-110 saturate-125 drop-shadow-[0_2px_8px_rgba(0,0,0,0.22)]"
            />
          </div>

          {/* 3. Heading & 4. Description inside Blueprint Frame */}
          <div className="relative mt-4 w-full border border-zinc-950/20 bg-zinc-950/[0.03] px-3.5 py-3 backdrop-blur-[4px]">
            <CornerTicks colorClassName="border-orange-600" />
            <h2 className="text-[24px] leading-[1.15] font-extrabold tracking-tight text-zinc-950 min-[414px]:text-[26px]">
              Automotive Care Products &amp; Detailing Solutions
            </h2>

            <p className="mt-2 text-[14px] leading-[1.55] font-medium text-zinc-950/90 min-[414px]:text-[15px]">
              Professional car care formulas, paint protection, and complete
              detailing workshop supplies engineered for performance and lasting
              results.
            </p>
          </div>

          {/* 5. Primary Button (44px+ touch target) */}
          <div className="mt-5 flex w-full flex-col items-start">
            <Link
              href="/products"
              className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0a0a0a] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/25 transition active:scale-[0.98] min-[414px]:w-auto"
            >
              <span>Explore Our Products</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* 7. Full Vehicle Image BELOW Text & CTAs (Zero visible edges on all 4 sides) */}
        <div
          className="relative mt-2 aspect-[3/2] w-full overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%), linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%), linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            maskComposite: "intersect",
          }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={`mobile-${slide.id}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out ${isActive
                  ? "translate-x-0 scale-100 opacity-100"
                  : "translate-x-6 scale-[1.03] opacity-0"
                  }`}
              >
                <Image
                  src={slide.mobileImage}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  unoptimized
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            );
          })}
        </div>

        {/* 8. Slider Controls BELOW the Vehicle */}
        <div className="mt-3 flex items-center justify-between px-4 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold tracking-wider text-zinc-950">
              0{activeSlide + 1} — 0{HERO_SLIDES.length}
            </span>
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={`mobile-dot-${slide.id}`}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show car ${idx + 1}`}
                  className="flex h-8 items-center"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-all duration-300 ${idx === activeSlide
                      ? "w-7 bg-zinc-950"
                      : "w-4 bg-zinc-950/35"
                      }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous car"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-950/50 bg-transparent text-zinc-950 transition active:bg-zinc-950 active:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next car"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-950/50 bg-transparent text-zinc-950 transition active:bg-zinc-950 active:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================== DESKTOP / TABLET HERO (>= 768px — UNCHANGED) ==================== */}
      <div className="relative hidden min-h-[540px] w-full overflow-hidden bg-gradient-to-br from-[#fef08a] via-[#fbbf24] to-[#ea580c] md:block lg:min-h-[600px]">
        {/* Stacked Supercar Slides with Smooth Crossfade & Horizontal Glide */}
        <div
          className="pointer-events-none absolute inset-0 will-change-transform transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`,
          }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out ${isActive
                  ? "translate-x-0 scale-100 opacity-100"
                  : "translate-x-8 scale-[1.03] opacity-0"
                  }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-cover object-[75%_center] lg:object-right"
                />
              </div>
            );
          })}
        </div>

        {/* Luminous Warm-Yellow Left Spotlight so Orange/Black Logo Stands Out Sharply */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_18%_42%,rgba(255,248,210,0.92)_0%,rgba(253,224,71,0.72)_42%,rgba(251,191,36,0.18)_74%,transparent_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f59e0b]/55 via-transparent to-transparent lg:hidden" />

        {/* Hero Foreground Container */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-4 py-12 sm:px-10 lg:min-h-[580px] lg:px-12 lg:py-14">
          {/* Static Left Content Block (Cleanly separated from car bumper) */}
          <div
            className={`max-w-md lg:max-w-[470px] transition-all duration-700 ease-out ${mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
          >
            {/* Eyebrow with 3 slanted motorsport slashes */}
            <div className="flex items-center gap-2 whitespace-nowrap text-[9.5px] font-black italic tracking-[0.08em] text-zinc-950 uppercase sm:gap-2.5 sm:text-[13.5px] sm:tracking-[0.14em] lg:-translate-y-4">
              <span aria-hidden="true" className="inline-flex items-center gap-[3px]">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="block h-3.5 w-[5px] -skew-x-[22deg] bg-zinc-950 sm:h-4 sm:w-[6px]" />
                ))}
              </span>
              <span>ONE BRAND. COMPLETE AUTOMOTIVE SOLUTIONS.</span>
            </div>

            {/* Official CarVibes Canada Logo */}
            <div className="mt-5">
              <h1 className="sr-only">CarVibes Canada</h1>
              <Image
                src="/carvibes canada logo.png"
                alt="CarVibes Canada"
                width={1610}
                height={424}
                priority
                unoptimized
                className="h-auto w-[280px] object-contain contrast-110 saturate-125 drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)] sm:w-[390px] lg:w-[450px]"
              />
            </div>

            <div className="relative mt-5 max-w-[445px] border border-zinc-950/20 bg-zinc-950/[0.025] px-4 py-3.5 backdrop-blur-[4px] lg:translate-y-4">
              <CornerTicks colorClassName="border-orange-600" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-zinc-950/[0.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-zinc-950/[0.06]"
              />
              <p className="relative text-[17px] font-bold text-zinc-950 sm:text-[19px]">
                Automotive Care Products &amp; Detailing Solutions
              </p>

              <p className="relative mt-2 max-w-[410px] text-[13.5px] leading-[1.55] font-medium text-zinc-950/85">
                Professional car care formulas, paint protection, and complete
                detailing workshop supplies engineered for performance and lasting
                results.
              </p>
            </div>

            {/* Dual CTAs (Only these buttons shift lower without moving the text above) */}
            <div className="relative z-10 mt-10 flex flex-wrap items-center gap-5 lg:translate-y-8">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0a0a0a] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                <span>Explore Our Products</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/#about"
                className="group inline-flex items-center gap-2 border-b-[1.5px] border-zinc-950 pb-1 text-sm font-bold text-zinc-950 transition hover:opacity-75"
              >
                <span>Discover Our Solutions</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Bottom-Right Slider Controls (Anchored independently in bottom-right) */}
          <div className="mt-10 flex items-center justify-end gap-5 lg:absolute lg:right-12 lg:bottom-7 lg:mt-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold tracking-wider text-zinc-950">
                0{activeSlide + 1} — 0{HERO_SLIDES.length}
              </span>
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show car ${idx + 1}`}
                    className={`h-[3px] rounded-full transition-all duration-300 ${idx === activeSlide
                      ? "w-7 bg-zinc-950"
                      : "w-4 bg-zinc-950/30 hover:bg-zinc-950/60"
                      }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous car"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-950/50 bg-transparent text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next car"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-950/50 bg-transparent text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== 4 PHOTOGRAPHIC CATEGORY CARDS ==================== */}
      <div className="border-t border-zinc-200 bg-zinc-100/80 transition-colors dark:border-white/10 dark:bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {CATEGORY_CARDS.map((card, idx) => {
              const Icon = card.Icon;
              return (
                <Link
                  key={card.id}
                  href={`/products?line=${encodeURIComponent(card.name)}`}
                  className="cv-line-trace group relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#0b0b0f] p-5 shadow-md shadow-black/10 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-orange-500/55 hover:shadow-[0_12px_32px_-8px_rgba(249,115,22,0.35)] dark:border-white/10 dark:shadow-black/50 sm:min-h-[235px] sm:p-6"
                >
                  {/* Orange Corner Ticks */}
                  <span className="pointer-events-none absolute inset-0 z-20">
                    <CornerTicks />
                  </span>

                  {/* Photographic Background */}
                  <Image
                    src={card.image}
                    alt={card.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center opacity-80 transition-all duration-500 ease-out group-hover:scale-110 group-hover:opacity-95"
                  />
                  {/* Bottom-to-Top Editorial Scrim for Crisp Text Contrast */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/60 to-[#050505]/20 transition-opacity duration-300" />
                  {/* Subtle Ambient Orange Glow on Hover */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(249,115,22,0.22),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Top Row: Orange-Tinted Icon Badge + Index */}
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/15 text-orange-400 backdrop-blur-sm transition-all duration-300 group-hover:border-orange-500/70 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(249,115,22,0.45)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-white/50 transition-colors duration-300 group-hover:text-orange-400">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Bottom Row: Title, Tagline & Action */}
                  <div className="relative z-10 mt-8">
                    <h2 className="text-lg font-bold tracking-tight text-white">
                      {card.name}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {card.tagline}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3">
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-zinc-300 uppercase transition-colors group-hover:text-orange-400">
                        Explore
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-orange-500 group-hover:bg-orange-500">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
