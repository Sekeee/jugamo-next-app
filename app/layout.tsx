import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ЖУГАМО | Монгол дахь Японд төгсөгчдийн нийгэмлэг",
    template: "%s | ЖУГАМО",
  },
  description:
    "Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг. Association of Mongolian Alumni of Japanese Schools.",
  openGraph: {
    title: "ЖУГАМО — Монгол дахь Японд төгсөгчдийн нийгэмлэг",
    description:
      "Японд суралцаж төгссөн Монгол иргэдийн нийгэмлэг. Мэдээ, үйл ажиллагаа, зургийн цомог, ном.",
    url: "https://jugamo.mn",
    siteName: "ЖУГАМО",
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
