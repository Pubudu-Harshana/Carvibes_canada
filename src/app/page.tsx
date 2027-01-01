import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Droplets,
  Eye,
  MapPin,
  Phone,
  Target,
  Truck,
  Wrench,
} from "lucide-react";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  PRODUCT_CATEGORIES,
  WHY_CHOOSE_PILLARS,
} from "@/data/products";
import HeroSection from "@/components/HeroSection";
import FlagshipShowcase from "@/components/FlagshipShowcase";
import {
  AirflowBackdrop,
  BlueprintGrid,
  CornerTicks,
  SlantedDivider,
} from "@/components/MotorsportLines";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION + 4 PHOTOGRAPHIC CATEGORY CARDS */}
      <HeroSection />

      {/* CANADIAN TRUST STRIP */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-5 transition-colors dark:border-white/10 dark:bg-[#0a0a0e]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: MapPin, label: "Toronto & GTA Dispatch" },
            { icon: Truck, label: "Canada-Wide Supply" },
            { icon: Award, label: "Transparent CAD Pricing" },
            { icon: Wrench, label: "Pro Workshop & Retail" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                <Icon className="h-4 w-4 shrink-0 text-orange-500" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* FLAGSHIP BEST-SELLERS SHOWCASE */}
      <FlagshipShowcase />

      {/* ABOUT CARVIBES SECTION */}
      <SlantedDivider label="About CarVibes" />
      <section
        id="about"
        className="relative overflow-hidden border-b border-zinc-200 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#09090c] sm:py-24"
      >
        <BlueprintGrid />
        <AirflowBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-orange-600 uppercase dark:text-orange-500">
                About CarVibes
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                Your Trusted Partner in Automotive Products &amp; Solutions
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                <p>
                  CarVibes Canada develops and supplies professional automotive
                  care products alongside complete workshop equipment and
                  solutions—helping businesses improve operational efficiency,
                  enhance service quality, and deliver exceptional customer
                  experiences.
                </p>
                <p>
                  Built around two core pillars—high-performance car care
                  formulas and end-to-end workshop support—we partner with
                  everyone from everyday vehicle owners to detailing studios and
                  new workshop entrepreneurs.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Everyday Vehicle Care",
                  "Professional Detailers",
                  "Automotive Workshops",
                ].map((audience) => (
                  <span
                    key={audience}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </div>

            {/* Two Core Pillars Card Stack */}
            <div className="space-y-4 lg:col-span-5">
              <div className="cv-line-trace relative rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-[#101015]">
                <CornerTicks />
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500 dark:text-orange-400">
                  <Droplets className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
                  Quality Automotive Care Products
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  From touchless car wash shampoos and interior/exterior
                  cleaners to ceramic and graphene protection engineered for
                  consistent showroom results.
                </p>
              </div>

              <div className="cv-line-trace relative rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-[#101015]">
                <CornerTicks />
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500 dark:text-orange-400">
                  <Wrench className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
                  Complete Workshop Solutions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Empowering automotive professionals and detailing
                  entrepreneurs with the equipment, consumables, and expertise
                  needed to run efficient workshops.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PRODUCTS SECTION */}
      <section
        id="products"
        className="border-b border-zinc-200 bg-[#f8fafc] py-20 transition-colors dark:border-white/10 dark:bg-[#070709] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-orange-600 uppercase dark:text-orange-500">
                Our Products
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                Quality Products. Reliable Performance.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                Built around quality, performance, reliability, and value to
                meet the demands of modern vehicle maintenance and detailing.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Browse Full Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.number}
                href={`/products?category=${category.number}`}
                className="cv-line-trace group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-[#0c0c10] dark:hover:bg-[#101016]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                      {category.number}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 transition group-hover:text-orange-600 dark:text-zinc-400 dark:group-hover:text-orange-400">
                      {category.items.length} products{" "}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {category.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CARVIBES CANADA SECTION */}
      <SlantedDivider label="Why CarVibes Canada" />
      <section
        id="why-us"
        className="relative overflow-hidden border-b border-zinc-200 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#09090c] sm:py-24"
      >
        <BlueprintGrid />
        <AirflowBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-orange-600 uppercase dark:text-orange-500">
              Why CarVibes Canada?
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Built Around Quality. Driven by Innovation.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="cv-line-trace rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-[#0f0f14]"
              >
                <span className="font-mono text-xs font-bold text-orange-600 dark:text-orange-500">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-zinc-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* OUR VISION & OUR MISSION */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="cv-line-trace relative rounded-2xl border border-zinc-200 bg-zinc-50 p-8 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#111117] dark:to-[#0a0a0e]">
              <CornerTicks />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500 dark:text-orange-400">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Our Vision
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                To become a recognized automotive products provider,
                contributing to the advancement of the automotive industry
                through quality, innovation, and trusted partnerships.
              </p>
            </div>

            <div className="cv-line-trace relative rounded-2xl border border-zinc-200 bg-zinc-50 p-8 shadow-xs transition hover:border-orange-500/40 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#111117] dark:to-[#0a0a0e]">
              <CornerTicks />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500 dark:text-orange-400">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Our Mission
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
                To deliver reliable automotive products and practical industry
                solutions while building long-term partnerships and creating
                sustainable value for our customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GET IN TOUCH CTA SECTION (Phone only, NO email) */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#070709] py-24 sm:py-28"
      >
        <Image
          src="/contact-canada.jpg"
          alt="Toronto Canada skyline at twilight"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-[#070709]/55 to-[#050505]/95" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-orange-600/15 to-transparent" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-orange-400 uppercase">
            CarVibes Canada
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get in Touch With Our Team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            Ready to stock professional automotive care products or equip your
            detailing workshop? Speak directly with our team today.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex items-center gap-3 rounded-xl bg-orange-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-orange-600/25 transition hover:bg-orange-500"
            >
              <Phone className="h-5 w-5" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
