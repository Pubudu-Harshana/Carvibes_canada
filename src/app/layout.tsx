import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carvibesglobal.com"),
  alternates: {
    canonical: "/",
  },
  title: "CarVibes Canada | Automotive Care Products & Detailing Solutions",
  description:
    "Discover professional automotive care products and complete workshop solutions across Canada. Car Shampoo, Interior Care, Exterior Care, and Premium Coatings.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "CarVibes Canada | Automotive Care Products & Detailing Solutions",
    description:
      "Professional automotive care products, ceramic & graphene coatings, and detailing workshop supplies across Canada.",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/landingpage.jpg",
        width: 1920,
        height: 1080,
        alt: "CarVibes Canada Detailing Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CarVibes Canada | Automotive Care Products & Detailing Solutions",
    description:
      "Professional automotive care products, ceramic & graphene coatings, and detailing workshop supplies across Canada.",
    images: ["/landingpage.jpg"],
  },
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('carvibes_canada_theme_v1');
    var root = document.documentElement;
    if (t === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-zinc-900 transition-colors duration-200 selection:bg-orange-600/30 selection:text-zinc-900 dark:bg-[#070709] dark:text-zinc-100 dark:selection:text-white">
        <ThemeProvider>
          <CartProvider>
            <SmoothScroll />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
