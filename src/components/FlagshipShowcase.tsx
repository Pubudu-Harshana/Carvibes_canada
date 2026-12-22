"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { formatCAD, PRODUCT_CATEGORIES, type ProductItem } from "@/data/products";
import { useCart } from "@/context/CartContext";

const FLAGSHIP_IDS = [
  "touchless-pink-bomb-pre-wash",
  "ceramic-water-slide-car-shampoo",
  "gl111-ceramic-spray-coating",
  "graphene-coatings",
];

const FLAGSHIP_PRODUCTS: ProductItem[] = PRODUCT_CATEGORIES.flatMap(
  (c) => c.items
).filter((item) => FLAGSHIP_IDS.includes(item.id));

export default function FlagshipShowcase() {
  const { addItem, openCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (product: ProductItem) => {
    addItem(product, 1);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section className="border-b border-zinc-200 bg-[#f8fafc] py-20 transition-colors dark:border-white/10 dark:bg-[#070709] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-orange-600 uppercase dark:text-orange-500">
              {"///"} Flagship Lineup
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Popular Canadian Best-Sellers
            </h2>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-xs font-bold tracking-wider text-orange-600 uppercase transition hover:text-orange-500 dark:text-orange-400"
          >
            <span>Shop all 24 products</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_PRODUCTS.map((product) => {
            const isAdded = addedId === product.id;
            return (
              <div
                key={product.id}
                className="group relative flex flex-col pt-20"
              >
                <div className="relative flex flex-1 flex-col justify-between rounded-[28px] border border-zinc-200/80 bg-white px-6 pt-28 pb-6 text-center shadow-[0_12px_36px_-18px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-orange-300/80 group-hover:bg-gradient-to-b group-hover:from-orange-50/90 group-hover:to-orange-100/60 group-hover:shadow-[0_22px_45px_-16px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-[#111116] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)] dark:group-hover:border-orange-500/40 dark:group-hover:from-orange-500/[0.14] dark:group-hover:to-[#131115]">
                  {/* Floating Bottle Image (No Box Behind It) */}
                  <Link
                    href={`/products?line=${encodeURIComponent(product.lineTag)}`}
                    className="absolute -top-20 left-1/2 flex h-44 w-44 -translate-x-1/2 items-end justify-center"
                  >
                    <div className="pointer-events-none absolute bottom-2 h-24 w-24 rounded-full bg-orange-500/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                    {product.image && (
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={190}
                        height={250}
                        className="relative z-10 h-44 w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105 dark:drop-shadow-[0_20px_28px_rgba(0,0,0,0.85)]"
                      />
                    )}
                  </Link>

                  <div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-[10px] font-bold tracking-[0.18em] text-orange-600 uppercase dark:text-orange-400">
                        {product.lineTag}
                      </span>
                      {product.badge && (
                        <span className="rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/products?line=${encodeURIComponent(product.lineTag)}`}
                      className="mt-2 block text-base font-bold leading-snug text-zinc-900 transition-colors hover:text-orange-600 dark:text-white dark:hover:text-orange-400"
                    >
                      {product.name}
                    </Link>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-zinc-200/80 pt-4 dark:border-white/10">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                        {product.size ?? product.categoryTitle}
                      </span>
                      <span className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white">
                        {formatCAD(product.price)}
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] font-bold tracking-wider uppercase shadow-sm transition active:scale-95 ${
                          isAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-orange-500/90 text-white hover:bg-orange-500 dark:bg-orange-600/85 dark:hover:bg-orange-500"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>

                      {isAdded && (
                        <button
                          type="button"
                          onClick={openCart}
                          className="rounded-full border border-zinc-300 bg-white px-3 py-2.5 text-[11px] font-bold text-zinc-900 transition hover:border-orange-500 dark:border-white/15 dark:bg-white/10 dark:text-white"
                        >
                          Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
