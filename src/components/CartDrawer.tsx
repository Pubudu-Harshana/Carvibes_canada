"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Download,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CONTACT_PHONE_DISPLAY, formatCAD } from "@/data/products";
import {
  buildWhatsAppOrderUrl,
  createReceiptMeta,
  downloadReceiptPdf,
} from "@/lib/receipt";

interface ReceiptMeta {
  orderId: string;
  createdAt: string;
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");
  const [receiptMeta, setReceiptMeta] = useState<ReceiptMeta | null>(null);

  if (!isOpen) return null;

  const handleOpenReceipt = () => {
    setReceiptMeta(createReceiptMeta());
  };

  const buildWhatsAppUrl = () =>
    buildWhatsAppOrderUrl({
      orderId: receiptMeta?.orderId,
      createdAt: receiptMeta?.createdAt,
      items,
      customerName,
      notes,
    });

  const handleDownloadPdfReceipt = () => {
    const meta = receiptMeta ?? createReceiptMeta();
    if (!receiptMeta) setReceiptMeta(meta);
    downloadReceiptPdf({
      orderId: meta.orderId,
      createdAt: meta.createdAt,
      items,
      customerName,
      notes,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => {
          setReceiptMeta(null);
          closeCart();
        }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0b0b0f]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-5 dark:border-white/10">
          <div className="flex items-center gap-3">
            {receiptMeta ? (
              <button
                type="button"
                onClick={() => setReceiptMeta(null)}
                aria-label="Back to cart"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-700 transition hover:bg-zinc-200 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-500 dark:text-orange-400">
                <ShoppingBag className="h-4 w-4" />
              </div>
            )}
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                {receiptMeta ? "Order Receipt" : "Your Order Cart"}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {receiptMeta
                  ? `Ref: ${receiptMeta.orderId}`
                  : `${totalItems} item${totalItems === 1 ? "" : "s"} selected`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setReceiptMeta(null);
              closeCart();
            }}
            aria-label="Close cart"
            className="rounded-lg border border-zinc-200 bg-zinc-100 p-2 text-zinc-600 transition hover:bg-zinc-200 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* BODY: Receipt View OR Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {receiptMeta ? (
            <div
              id="printable-receipt"
              className="rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm"
            >
              <div className="flex items-start justify-between border-b border-dashed border-zinc-300 pb-4">
                <div>
                  <Image
                    src="/carvibes canada logo.png"
                    alt="CarVibes Canada"
                    width={140}
                    height={42}
                    className="h-8 w-auto object-contain"
                  />
                  <p className="mt-1.5 text-[11px] font-medium text-zinc-500">
                    {CONTACT_PHONE_DISPLAY}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-md bg-orange-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-orange-600">
                    {receiptMeta.orderId}
                  </span>
                  <p className="mt-1 text-[10px] text-zinc-500">
                    {receiptMeta.createdAt}
                  </p>
                </div>
              </div>

              {(customerName.trim() || notes.trim()) && (
                <div className="mt-3 space-y-1 border-b border-dashed border-zinc-300 pb-3 text-xs">
                  {customerName.trim() && (
                    <p>
                      <span className="font-semibold text-zinc-500">
                        Customer:{" "}
                      </span>
                      <span className="font-bold text-zinc-900">
                        {customerName.trim()}
                      </span>
                    </p>
                  )}
                  {notes.trim() && (
                    <p>
                      <span className="font-semibold text-zinc-500">
                        Notes:{" "}
                      </span>
                      <span className="text-zinc-700">{notes.trim()}</span>
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4 space-y-2.5">
                {items.map((entry, idx) => (
                  <div
                    key={entry.product.id}
                    className="flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-zinc-900">
                        {idx + 1}. {entry.product.name}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {entry.quantity} × {formatCAD(entry.product.price)}
                        {entry.product.size ? ` • ${entry.product.size}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 font-bold text-zinc-900">
                      {formatCAD(entry.product.price * entry.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-dashed border-zinc-300 pt-3">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>Total Items</span>
                  <span className="font-semibold text-zinc-800">
                    {totalItems}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-base font-extrabold text-zinc-900">
                  <span>Estimated Total</span>
                  <span className="text-orange-600">
                    {formatCAD(subtotal)} CAD
                  </span>
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] text-zinc-400">
                Thank you for choosing CarVibes Canada!
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-white/10 dark:bg-white/5 dark:text-zinc-500">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
                Add products from the catalog to generate an order receipt or
                send directly via WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((entry) => (
                <div
                  key={entry.product.id}
                  className="flex gap-3.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/10 dark:bg-[#121218]"
                >
                  <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white p-1.5 dark:border-white/10 dark:bg-[#09090d]">
                    {entry.product.image && (
                      <Image
                        src={entry.product.image}
                        alt={entry.product.name}
                        width={56}
                        height={72}
                        className="h-full w-auto object-contain"
                      />
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                          {entry.product.name}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {formatCAD(entry.product.price)}
                          {entry.product.size ? ` • ${entry.product.size}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(entry.product.id)}
                        aria-label={`Remove ${entry.product.name}`}
                        className="rounded-md p-1 text-zinc-400 transition hover:bg-zinc-200 hover:text-red-500 dark:text-zinc-500 dark:hover:bg-white/5 dark:hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white dark:border-white/10 dark:bg-[#09090d]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(entry.product.id, entry.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.75rem] text-center text-xs font-semibold text-zinc-900 dark:text-white">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(entry.product.id, entry.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
                        {formatCAD(entry.product.price * entry.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional Name & Notes */}
              <div className="space-y-3 border-t border-zinc-200 pt-4 dark:border-white/10">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name or business (optional)"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-orange-500/50 focus:outline-none dark:border-white/10 dark:bg-[#09090d] dark:text-white dark:placeholder-zinc-500"
                />
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Delivery city or special requirements (optional)"
                  className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:border-orange-500/50 focus:outline-none dark:border-white/10 dark:bg-[#09090d] dark:text-white dark:placeholder-zinc-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-5 dark:border-white/10 dark:bg-[#08080b]">
            {receiptMeta ? (
              <div className="flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-bold text-zinc-900 transition hover:bg-zinc-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Print / PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPdfReceipt}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-bold text-zinc-900 transition hover:bg-zinc-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Receipt via WhatsApp</span>
                </a>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Estimated Total (CAD)
                  </span>
                  <span className="text-xl font-extrabold text-zinc-900 dark:text-white">
                    {formatCAD(subtotal)}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Order via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleOpenReceipt}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-xs font-bold text-zinc-900 transition hover:border-orange-500/50 hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  >
                    <FileText className="h-4 w-4 text-orange-500" />
                    <span>View / Download Receipt</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReceiptMeta(null);
                      clearCart();
                    }}
                    className="text-xs font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-300"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
