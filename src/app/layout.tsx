import type { Metadata } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/footer/footer";
import { MobileCta } from "@/components/ui/mobile-cta";
import { clinic } from "@/lib/data/clinic";
import { JsonLd, generateLocalBusinessSchema } from "@/components/seo/json-ld";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: clinic.seo.defaultTitle,
  description: clinic.seo.defaultDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${geist.variable} ${cormorant.variable}`}>
      <head>
        <JsonLd data={generateLocalBusinessSchema()} />
      </head>
      <body className="font-sans bg-background text-foreground antialiased selection:bg-sage/20 selection:text-dark flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-24">
          {children}
        </main>
        <Footer />
        <MobileCta />
      </body>
    </html>
  );
}



