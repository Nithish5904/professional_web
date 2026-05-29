import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infynest.example.com"),
  title: {
    default: "InfyNest Real Estate — Find Your Dream Property Across India",
    template: "%s | InfyNest Real Estate",
  },
  description:
    "Premium AI-powered real estate platform for India. Discover, value and invest in properties across 20+ Indian cities — Hyderabad, Bangalore, Mumbai, Delhi, Pune and more.",
  keywords: [
    "real estate India",
    "buy property India",
    "rent property India",
    "Hyderabad properties",
    "Bangalore properties",
    "AI property valuation",
    "RERA approved",
    "InfyNest",
  ],
  authors: [{ name: "InfyNest" }],
  openGraph: {
    title: "InfyNest Real Estate",
    description: "Find Your Dream Property Across India",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "InfyNest Real Estate",
    description: "Find Your Dream Property Across India",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
