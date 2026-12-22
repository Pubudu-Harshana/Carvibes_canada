import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/data/products";

export default function TermsOfUsePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-orange-600 transition hover:text-orange-500 dark:text-orange-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        Last updated: December 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            1. Product Catalog &amp; Pricing
          </h2>
          <p className="mt-2">
            All prices displayed on this website are listed in Canadian Dollars
            (CAD) and are subject to confirmation at the time of order. Product
            availability, packaging sizes, and wholesale/workshop quotes are
            confirmed directly by our team prior to fulfillment.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            2. Orders &amp; Receipts
          </h2>
          <p className="mt-2">
            Submitting an order cart via WhatsApp or downloading a PDF receipt
            constitutes an order inquiry, not a binding payment transaction.
            Orders are confirmed only after our team verifies stock and delivery
            details with you.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            3. Product Use
          </h2>
          <p className="mt-2">
            Automotive care products, compounds, and coatings should be used in
            accordance with label instructions and recommended safety
            precautions. Test on an inconspicuous surface prior to full
            application.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            4. Contact
          </h2>
          <p className="mt-2">
            For questions regarding orders, wholesale supply, or these terms,
            please reach CarVibes Canada at{" "}
            <a
              href={CONTACT_PHONE_HREF}
              className="font-semibold text-orange-600 hover:underline dark:text-orange-400"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
