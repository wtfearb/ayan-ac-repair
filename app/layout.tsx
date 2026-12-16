import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_INFO } from "@/lib/business";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.name} | 24/7 AC & Appliance Repair in Sharjah`,
  description: `24/7 emergency AC repair, duct AC cleaning, and home appliance repair in ${BUSINESS_INFO.cityCountry}. Rated ${BUSINESS_INFO.rating} stars across ${BUSINESS_INFO.reviewCount} verified Google reviews. Call ${BUSINESS_INFO.phoneDisplay}.`,
  openGraph: {
    title: `${BUSINESS_INFO.name} | 24/7 AC & Appliance Repair in Sharjah`,
    description: `${BUSINESS_INFO.hours}. Rated ${BUSINESS_INFO.rating}/5 (${BUSINESS_INFO.reviewCount} verified Google reviews) in Industrial Area 6, Sharjah.`,
    type: "website",
    locale: "en_AE",
    siteName: BUSINESS_INFO.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} overflow-x-hidden`}
    >
      <body className="min-h-screen overflow-x-hidden bg-white font-sans text-[#334155] antialiased selection:bg-[#0369A1] selection:text-white">
        {children}
      </body>
    </html>
  );
}
