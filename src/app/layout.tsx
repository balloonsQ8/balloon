import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { CartProvider } from "@/context/CartContext";

import { Outfit, Chewy } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const chewy = Chewy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-chewy",
});

export const metadata: Metadata = {
  title: "Balloonat | Kids Toys & Services Marketplace",
  description: "Shop for the best kids toys and book amazing services in Kuwait.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${chewy.variable} antialiased`}>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen pt-[88px]">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

