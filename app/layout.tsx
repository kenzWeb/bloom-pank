import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { Header, Footer } from "@/components/layout";
import { Marquee } from "@/components/layout/marquee";
import { ToastContainer } from "@/components/ui";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

const unbounded = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "BloomPunk — Дерзкие цветы",
  description: "Авторские букеты в стиле нео-брутализм. Доставка по Москве 24/7.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} ${unbounded.variable} antialiased min-h-screen flex flex-col`}>
        <Marquee />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ToastContainer />
      </body>
    </html>
  );
}
