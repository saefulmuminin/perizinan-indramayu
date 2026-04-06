import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { PageTransition } from "@/components/PageTransition";
import { PageLoader } from "@/components/PageLoader";
import { WAButton } from "@/components/WAButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Perizinan Indramayu - Konsultan Izin Bangunan & Perizinan",
  description:
    "Jasa konsultan perizinan bangunan, IMB, SLF, dan berbagai izin usaha di Indramayu dan sekitarnya. Berpengalaman, terpercaya, dan garansi selesai.",
  keywords: "perizinan indramayu, IMB indramayu, SLF, izin bangunan, konsultan perizinan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-(family-name:--font-poppins) antialiased">
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
        <Header />
        <main className="flex-1 overflow-x-hidden">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WAButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
