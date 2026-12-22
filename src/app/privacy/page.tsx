import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/data/products";

export default function PrivacyPolicyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        Last updated: December 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            CarVibes Canada does not require account registration or store
            payment card details on this website. Items added to your shopping
            cart and your light/dark theme preference are stored locally in your
            browser&apos;s storage (`localStorage`) for convenience.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            2. Orders &amp; Inquiries via WhatsApp
          </h2>
          <p className="mt-2">
            When you choose to submit an order or inquiry via WhatsApp, any
            name, delivery city, notes, or product selections you include are
            sent directly through WhatsApp to our team solely to confirm product
            availability, pricing, and delivery.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            3. PDF Receipts
          </h2>
          <p className="mt-2">
            PDF order receipts are generated directly inside your browser and
            are not uploaded to or stored on any external server.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            4. Contact
          </h2>
          <p className="mt-2">
            If you have any questions about this Privacy Policy, please contact
            CarVibes Canada directly at{" "}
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
