import type { Metadata } from "next";
import { Montserrat, Sorts_Mill_Goudy } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";
import "./globals.css";

const display = Sorts_Mill_Goudy({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const body = Montserrat({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Risolt Diamond — Fine jewellery", template: "%s · Risolt Diamond" },
  description: "Rings, necklaces, bracelets and earrings in gold with diamonds, coloured stones and pearls.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Overlays />
      </body>
    </html>
  );
}
