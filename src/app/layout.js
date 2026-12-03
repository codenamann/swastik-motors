import localFont from "next/font/local";
import {
  Barlow_Condensed,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { dealership } from "@/data/dealership";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const creativeThoughts = localFont({
  src: "../fonts/creative-thoughts/CreativeThoughts-Regular.otf",
  variable: "--font-creative",
  display: "swap",
});

const motivateBrand = localFont({
  src: "../fonts/motivate/Motivate.otf",
  variable: "--font-brand",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
  display: "swap",
});

export const metadata = {
  title: `${dealership.name} | ${dealership.brand} — ${dealership.location.city}`,
  description: dealership.description,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${creativeThoughts.variable} ${motivateBrand.variable} ${plusJakartaSans.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0C0C0E] text-foreground">
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
