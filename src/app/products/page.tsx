"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  Columns2,
  Download,
  Home,
  LayoutGrid,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Star,
  X,
} from "lucide-react";
import {
  FEATURED_LINES,
  formatCAD,
  PRODUCT_CATEGORIES,
  type ProductItem,
} from "@/data/products";
import { useCart } from "@/context/CartContext";
import {
  buildWhatsAppOrderUrl,
  createReceiptMeta,
  downloadReceiptPdf,
  type ReceiptDetails,
} from "@/lib/receipt";

type SortMode = "featured" | "price-asc" | "price-desc";
type GridCols = 2 | 3;

const ALL_LINES = [
  ...FEATURED_LINES.map((l) => l.name),
  "Workshop Supplies",
];

function ProductsCatalogContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const {
    items: cartItems,
    totalItems,
    subtotal,
    addItem,
    openCart,
  } = useCart();

  const selectedCategory = searchParams.get("category") ?? "all";
  const selectedLine = searchParams.get("line") ?? "all";

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [gridCols, setGridCols] = useState<GridCols>(3);
  const [catOpen, setCatOpen] = useState(true);
  const [lineOpen, setLineOpen] = useState(true);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const [localQuantities, setLocalQuantities] = useState<Record<string, number>>(
    {}
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [detailQty, setDetailQty] = useState(1);
  const [directReceipt, setDirectReceipt] = useState<ReceiptDetails | null>(
    null
  );

  const updateFilters = (nextCategory: string, nextLine: string) => {
    const params = new URLSearchParams();
    if (nextCategory !== "all") params.set("category", nextCategory);
    if (nextLine !== "all") params.set("line", nextLine);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const allProducts = useMemo<ProductItem[]>(
    () => PRODUCT_CATEGORIES.flatMap((cat) => cat.items),
    []
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = allProducts.filter((item) => {
      const matchesCategory =
        selectedCategory === "all"
          ? true
          : item.categoryNumber === selectedCategory;
      const matchesLine =
        selectedLine === "all" ? true : item.lineTag === selectedLine;
      const matchesQuery =
        normalizedQuery === ""
          ? true
          : item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.lineTag.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesLine && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });
  }, [allProducts, selectedCategory, selectedLine, query, sortBy]);

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedLine !== "all" ||
    query.trim() !== "";

  const resetFilters = () => {
    setQuery("");
    setSortBy("featured");
    router.replace(pathname, { scroll: false });
  };

  const getQty = (id: string) => localQuantities[id] ?? 1;

  const setQty = (id: string, next: number) => {
    setLocalQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, next),
    }));
  };

  const handleAddToCart = (item: ProductItem, qtyOverride?: number) => {
    const qty = qtyOverride ?? getQty(item.id);
    addItem(item, qty);
    setJustAddedId(item.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const openDetail = (item: ProductItem) => {
    setDetailQty(1);
    setDirectReceipt(null);
    setActiveProduct(item);
  };

  const getInCartQty = (id: string) =>
    cartItems.find((e) => e.product.id === id)?.quantity ?? 0;

  const activeCategoryLabel = PRODUCT_CATEGORIES.find(
    (c) => c.number === selectedCategory
  )?.title;

  const activeDirectReceipt: ReceiptDetails | null =
    directReceipt && directReceipt.items[0]?.product.id === activeProduct?.id
      ? directReceipt
      : null;

  const currentDirectUrl = activeProduct
    ? buildWhatsAppOrderUrl({
        orderId: activeDirectReceipt?.orderId,
        createdAt: activeDirectReceipt?.createdAt,
        items: [{ product: activeProduct, quantity: detailQty }],
      })
    : "#";

  return (
    <div className="min-h-screen bg-[#f5f7fa] pb-28 text-zinc-900 transition-colors dark:bg-[#070709] dark:text-zinc-100">
      {/* ==================== MOBILE APP VIEW (< md) ==================== */}
      <div className="md:hidden">
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-orange-600 uppercase dark:text-orange-500">
                CarVibes Canada
              </p>
              <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                Products
              </h1>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setTimeout(() => searchInputRef.current?.focus(), 50);
              }}
              aria-label="Toggle search"
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 shadow-xs dark:border-white/10 dark:bg-[#111116] dark:text-zinc-300"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {/* Expandable Mobile Search */}
          {mobileSearchOpen && (
            <div className="relative mt-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shampoos, coatings, pads..."
                className="w-full rounded-2xl border border-zinc-200 bg-white py-2.5 pr-9 pl-10 text-xs text-zinc-900 placeholder-zinc-400 shadow-xs focus:border-orange-500 focus:outline-none dark:border-white/10 dark:bg-[#111116] dark:text-white dark:placeholder-zinc-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Horizontal Scrollable Category/Line Tabs */}
          <div className="no-scrollbar mt-5 flex items-center gap-5 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => updateFilters("all", "all")}
              className={`shrink-0 text-xs font-bold tracking-wider uppercase transition ${
                selectedLine === "all" && selectedCategory === "all"
                  ? "text-orange-600 dark:text-orange-500"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              All
            </button>
            {ALL_LINES.map((lineName) => {
              const active = selectedLine === lineName;
              return (
                <button
                  key={lineName}
                  type="button"
                  onClick={() => updateFilters("all", active ? "all" : lineName)}
                  className={`shrink-0 text-xs font-bold tracking-wider uppercase transition ${
                    active
                      ? "text-orange-600 dark:text-orange-500"
                      : "text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  {lineName}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Staggered Mobile Product Grid */}
        <div className="px-4 pt-2">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-xs dark:border-white/10 dark:bg-[#101015]">
              <p className="text-sm font-bold text-zinc-900 dark:text-white">
                No products found
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-full bg-orange-600 px-5 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 items-start gap-3.5">
              {filteredProducts.map((item, idx) => {
                const isAdded = justAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => openDetail(item)}
                    className={`cursor-pointer rounded-3xl border border-zinc-200/80 bg-white p-3.5 shadow-sm transition active:scale-[0.98] dark:border-white/10 dark:bg-[#111116] dark:shadow-none ${
                      idx % 2 === 1 ? "mt-5" : ""
                    }`}
                  >
                    <div className="flex h-36 items-center justify-center rounded-2xl bg-zinc-50 p-2 dark:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent)]">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={130}
                          height={170}
                          className="h-32 w-auto object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_10px_16px_rgba(0,0,0,0.8)]"
                        />
                      )}
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-extrabold text-zinc-900 dark:text-white">
                          {formatCAD(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(item, 1);
                          }}
                          aria-label={`Add ${item.name} to cart`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-white transition ${
                            isAdded ? "bg-emerald-600" : "bg-orange-600"
                          }`}
                        >
                          {isAdded ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-xs font-bold leading-snug text-zinc-900 dark:text-zinc-100">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[10px] text-zinc-500">
                        {item.size ?? item.lineTag}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Mobile Bottom App Navigation Bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 px-6 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#0d0d12]/95">
          <div className="mx-auto flex max-w-md items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>

            <span className="flex items-center gap-2 rounded-full bg-orange-500/15 px-4 py-1.5 text-xs font-bold text-orange-600 dark:text-orange-400">
              <LayoutGrid className="h-4 w-4" />
              <span>Catalog</span>
            </span>

            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
                setTimeout(() => searchInputRef.current?.focus(), 200);
              }}
              aria-label="Search products"
              className="p-2 text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open WhatsApp cart"
              className="relative p-2 text-zinc-700 transition hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-orange-600 px-1 text-[9px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ==================== DESKTOP VIEW (>= md) ==================== */}
      <div className="hidden md:block">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-14">
          <div className="flex gap-10">
            {/* LEFT SIDEBAR: Filters */}
            <aside className="w-60 shrink-0">
              <div className="sticky top-28 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                    Filters
                  </h2>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-xs font-semibold text-orange-600 transition hover:text-orange-500 dark:text-orange-400"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {/* Search */}
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-3 pl-9 text-xs text-zinc-900 placeholder-zinc-400 shadow-xs focus:border-orange-500 focus:outline-none dark:border-white/10 dark:bg-[#111116] dark:text-white dark:placeholder-zinc-500"
                  />
                </div>

                {/* Category Filter Group */}
                <div className="border-t border-zinc-200 pt-5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setCatOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between text-xs font-bold tracking-wide text-zinc-700 uppercase dark:text-zinc-300"
                  >
                    <span>Categories</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform dark:text-zinc-500 ${
                        catOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {catOpen && (
                    <div className="mt-3.5 space-y-2.5">
                      {PRODUCT_CATEGORIES.map((cat) => {
                        const active = selectedCategory === cat.number;
                        return (
                          <button
                            key={cat.number}
                            type="button"
                            onClick={() =>
                              updateFilters(
                                active ? "all" : cat.number,
                                "all"
                              )
                            }
                            className="flex w-full items-center justify-between text-left text-xs text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          >
                            <span
                              className={
                                active
                                  ? "font-semibold text-zinc-950 dark:text-white"
                                  : ""
                              }
                            >
                              {cat.title}
                            </span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                                active
                                  ? "border-orange-500 bg-orange-500 text-white"
                                  : "border-zinc-300 bg-white dark:border-white/20 dark:bg-[#111116]"
                              }`}
                            >
                              {active && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Product Line Filter Group */}
                <div className="border-t border-zinc-200 pt-5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setLineOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between text-xs font-bold tracking-wide text-zinc-700 uppercase dark:text-zinc-300"
                  >
                    <span>Product Line</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform dark:text-zinc-500 ${
                        lineOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {lineOpen && (
                    <div className="mt-3.5 space-y-2.5">
                      {ALL_LINES.map((lineName) => {
                        const active = selectedLine === lineName;
                        return (
                          <button
                            key={lineName}
                            type="button"
                            onClick={() =>
                              updateFilters("all", active ? "all" : lineName)
                            }
                            className="flex w-full items-center justify-between text-left text-xs text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          >
                            <span
                              className={
                                active
                                  ? "font-semibold text-zinc-950 dark:text-white"
                                  : ""
                              }
                            >
                              {lineName}
                            </span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                                active
                                  ? "border-orange-500 bg-orange-500 text-white"
                                  : "border-zinc-300 bg-white dark:border-white/20 dark:bg-[#111116]"
                              }`}
                            >
                              {active && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* MAIN CATALOG AREA */}
            <div className="min-w-0 flex-1">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                  <Link
                    href="/"
                    className="transition hover:text-zinc-700 dark:hover:text-zinc-300"
                  >
                    Home
                  </Link>
                  <span>/</span>
                  <span className="font-medium text-zinc-600 dark:text-zinc-300">
                    Catalog
                  </span>
                </div>

                <div className="mt-2 flex items-end justify-between gap-4">
                  <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                    Product Catalog
                  </h1>
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {filteredProducts.length} product
                    {filteredProducts.length === 1 ? "" : "s"} • CAD Pricing
                  </span>
                </div>
              </div>

              {/* Active Chips + Sort / Grid Controls */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  {activeCategoryLabel && (
                    <button
                      type="button"
                      onClick={() => updateFilters("all", selectedLine)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-xs transition hover:border-orange-500/50 dark:border-white/10 dark:bg-[#111116] dark:text-zinc-200"
                    >
                      <X className="h-3 w-3 text-zinc-400" />
                      <span>{activeCategoryLabel}</span>
                    </button>
                  )}
                  {selectedLine !== "all" && (
                    <button
                      type="button"
                      onClick={() => updateFilters(selectedCategory, "all")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-xs transition hover:border-orange-500/50 dark:border-white/10 dark:bg-[#111116] dark:text-zinc-200"
                    >
                      <X className="h-3 w-3 text-zinc-400" />
                      <span>{selectedLine}</span>
                    </button>
                  )}
                  {query.trim() !== "" && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-xs transition hover:border-orange-500/50 dark:border-white/10 dark:bg-[#111116] dark:text-zinc-200"
                    >
                      <X className="h-3 w-3 text-zinc-400" />
                      <span>&ldquo;{query.trim()}&rdquo;</span>
                    </button>
                  )}
                  {!hasActiveFilters && (
                    <span className="text-xs text-zinc-400 dark:text-zinc-500">
                      All CarVibes Canada products
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Sort by</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortMode)}
                      aria-label="Sort products"
                      className="rounded-lg bg-transparent py-1 pr-2 font-semibold text-zinc-900 focus:outline-none dark:bg-[#070709] dark:text-white"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 shadow-xs dark:border-white/10 dark:bg-[#111116]">
                    <button
                      type="button"
                      onClick={() => setGridCols(3)}
                      aria-label="3 column grid"
                      className={`rounded-md p-1.5 transition ${
                        gridCols === 3
                          ? "bg-orange-600 text-white"
                          : "text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGridCols(2)}
                      aria-label="2 column grid"
                      className={`rounded-md p-1.5 transition ${
                        gridCols === 2
                          ? "bg-orange-600 text-white"
                          : "text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
                      }`}
                    >
                      <Columns2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop Floating-Bottle Cards */}
              {filteredProducts.length === 0 ? (
                <div className="mt-12 rounded-3xl border border-zinc-200 bg-white p-12 text-center shadow-xs dark:border-white/10 dark:bg-[#111116]">
                  <p className="text-base font-bold text-zinc-900 dark:text-white">
                    No matching products found
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                    Try clearing your search or selecting another filter.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-full bg-orange-600 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-orange-500"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div
                  className={`mt-10 grid gap-x-6 gap-y-14 ${
                    gridCols === 2
                      ? "grid-cols-2"
                      : "grid-cols-2 xl:grid-cols-3"
                  }`}
                >
                  {filteredProducts.map((item) => {
                    const qty = getQty(item.id);
                    const inCartQty = getInCartQty(item.id);
                    const isAdded = justAddedId === item.id;

                    return (
                      <div
                        key={item.id}
                        className="group relative flex flex-col items-center pt-24"
                      >
                        <div
                          onClick={() => openDetail(item)}
                          className="relative flex w-full flex-1 cursor-pointer flex-col items-center rounded-[28px] border border-zinc-200/80 bg-white px-6 pt-32 pb-6 text-center shadow-[0_12px_36px_-18px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-orange-300/80 group-hover:bg-gradient-to-b group-hover:from-orange-50/90 group-hover:to-orange-100/60 group-hover:shadow-[0_20px_42px_-16px_rgba(249,115,22,0.22)] dark:border-white/10 dark:bg-[#111116] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)] dark:group-hover:border-orange-500/35 dark:group-hover:from-orange-500/[0.14] dark:group-hover:to-[#131115] dark:group-hover:shadow-[0_20px_42px_-16px_rgba(249,115,22,0.22)]"
                        >
                          {/* Floating Product Image */}
                          <div className="pointer-events-none absolute -top-24 left-1/2 flex h-52 w-48 -translate-x-1/2 items-end justify-center">
                            {item.image && (
                              <Image
                                src={item.image}
                                alt={item.name}
                                width={210}
                                height={280}
                                className="h-48 w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.22)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105 dark:drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)]"
                              />
                            )}
                          </div>

                          <h3 className="text-base font-bold leading-snug text-zinc-900 transition-colors dark:text-white">
                            {item.name}
                          </h3>

                          <p className="mt-2 line-clamp-2 min-h-[2.25rem] text-xs leading-relaxed text-zinc-500 transition-colors group-hover:text-zinc-700 dark:text-zinc-400 dark:group-hover:text-zinc-300">
                            {item.description}
                          </p>

                          <div className="mt-4 flex items-baseline justify-center gap-3">
                            <span className="text-xs font-medium text-zinc-400 transition-colors group-hover:text-orange-600/80 dark:text-zinc-500 dark:group-hover:text-orange-300/80">
                              {item.size ? `1 × ${item.size}` : item.lineTag}
                            </span>
                            <span className="text-xl font-extrabold tracking-tight text-zinc-900 transition-colors dark:text-white">
                              {formatCAD(item.price)}
                            </span>
                          </div>

                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="mt-5 flex w-full items-center justify-center gap-3"
                          >
                            <div className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-zinc-700 dark:text-zinc-300">
                              <button
                                type="button"
                                onClick={() => setQty(item.id, qty - 1)}
                                aria-label="Decrease quantity"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 transition hover:bg-orange-500/10 hover:text-orange-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[1rem] text-center text-xs font-bold">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(item.id, qty + 1)}
                                aria-label="Increase quantity"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 transition hover:bg-orange-500/10 hover:text-orange-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleAddToCart(item)}
                              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase shadow-sm transition active:scale-95 ${
                                isAdded
                                  ? "bg-emerald-600 text-white"
                                  : "bg-orange-500/90 text-white shadow-orange-500/20 hover:bg-orange-500 hover:shadow-md hover:shadow-orange-500/30 dark:bg-orange-600/85 dark:hover:bg-orange-500/90"
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <span>Add to Cart</span>
                              )}
                            </button>
                          </div>

                          {inCartQty > 0 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openCart();
                              }}
                              className="mt-2.5 text-[11px] font-semibold text-orange-600 underline-offset-2 hover:underline dark:text-orange-400"
                            >
                              {inCartQty} in cart • View
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Floating WhatsApp Cart Bar */}
        {totalItems > 0 && (
          <div className="fixed inset-x-0 bottom-5 z-40 mx-auto max-w-lg px-4">
            <button
              type="button"
              onClick={openCart}
              className="flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-950 px-5 py-3.5 text-left text-white shadow-2xl shadow-black/50 backdrop-blur-xl transition hover:border-orange-500/40 dark:border-white/10 dark:bg-[#111116]/95"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    {totalItems} item{totalItems === 1 ? "" : "s"} in cart
                  </p>
                  <p className="text-xs text-zinc-400">
                    Total: {formatCAD(subtotal)} CAD
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white">
                <MessageCircle className="h-3.5 w-3.5" />
                Send on WhatsApp
              </span>
            </button>
          </div>
        )}
      </div>

      {/* ==================== PRODUCT DETAIL SHEET ==================== */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
          <div
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-t-[32px] border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0d0d12] sm:rounded-[32px]">
            {/* Top Curved CarVibes Orange Hero */}
            <div className="relative rounded-b-[40px] bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 px-6 pt-5 pb-8 text-white">
              <div className="pointer-events-none absolute -top-12 -left-10 h-56 w-56 rounded-full bg-white/15 blur-3xl" />

              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product detail"
                className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative z-10 mt-2 grid grid-cols-12 items-center gap-4">
                <div className="col-span-6 flex items-center justify-center">
                  {activeProduct.image && (
                    <Image
                      src={activeProduct.image}
                      alt={activeProduct.name}
                      width={260}
                      height={340}
                      className="h-60 w-auto object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.42)] sm:h-64"
                    />
                  )}
                </div>

                <div className="col-span-6 flex flex-col items-start justify-center">
                  <span className="text-[11px] font-semibold tracking-wider text-orange-100 uppercase">
                    {activeProduct.lineTag}
                  </span>
                  <h2 className="mt-1 text-xl font-extrabold leading-tight text-white sm:text-2xl">
                    {activeProduct.name}
                  </h2>

                  <div className="mt-2.5 flex items-center gap-0.5 text-amber-300">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-300"
                      />
                    ))}
                  </div>

                  <div className="mt-3.5 inline-flex rounded-2xl bg-white px-4 py-1.5 text-lg font-extrabold text-orange-600 shadow-lg">
                    {formatCAD(activeProduct.price)}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Info + Actions */}
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                {activeProduct.size ? (
                  <span className="rounded-xl bg-orange-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
                    {activeProduct.size}
                  </span>
                ) : (
                  <span className="rounded-xl bg-orange-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
                    {activeProduct.lineTag}
                  </span>
                )}
                <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100 px-2 py-1 dark:border-white/10 dark:bg-[#15151c]">
                  <button
                    type="button"
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-1 text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[1.5rem] text-center text-xs font-bold text-zinc-900 dark:text-white">
                    {detailQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDetailQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-1 text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="mt-4 text-sm font-bold text-zinc-900 dark:text-white">
                {activeProduct.categoryTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {activeProduct.description}
              </p>

              {/* Bottom Split Action Bar */}
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(activeProduct, detailQty);
                    setActiveProduct(null);
                    openCart();
                  }}
                  aria-label="Add to cart"
                  className="flex h-12 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-lg shadow-orange-600/25 transition hover:bg-orange-500"
                >
                  <ShoppingCart className="h-5 w-5" />
                </button>

                <a
                  href={currentDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const meta = createReceiptMeta();
                    setDirectReceipt({
                      orderId: meta.orderId,
                      createdAt: meta.createdAt,
                      items: [{ product: activeProduct, quantity: detailQty }],
                    });
                  }}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-900 text-sm font-bold text-white transition hover:bg-emerald-600 dark:border-white/10 dark:bg-[#171720] dark:hover:border-emerald-500/50"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Buy Now via WhatsApp</span>
                </a>
              </div>

              {/* Direct Receipt Bar (appears after clicking Buy Now, or anytime as PDF download) */}
              {directReceipt ? (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      Receipt Ready ({directReceipt.orderId})
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      Save your PDF copy of this order.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadReceiptPdf(directReceipt)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const meta = createReceiptMeta();
                    const receipt: ReceiptDetails = {
                      orderId: meta.orderId,
                      createdAt: meta.createdAt,
                      items: [{ product: activeProduct, quantity: detailQty }],
                    };
                    setDirectReceipt(receipt);
                    downloadReceiptPdf(receipt);
                  }}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 text-xs font-semibold text-zinc-700 transition hover:border-orange-500/40 hover:text-orange-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-orange-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF Receipt</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f5f7fa] px-4 py-20 text-center text-sm text-zinc-500 dark:bg-[#070709] dark:text-zinc-400">
          Loading Product Catalog...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
