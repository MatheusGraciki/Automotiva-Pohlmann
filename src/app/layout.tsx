import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { seo } from "@/config/seo";
import "@/styles/globals.css";

const inter = localFont({
  src: "../styles/fonts/inter-latin.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-inter",
});

const montserrat = localFont({
  src: "../styles/fonts/montserrat-latin.woff2",
  weight: "700 800",
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: seo.siteUrl,
  robots: { index: seo.indexable, follow: seo.indexable },
  icons: { icon: seo.icon },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang={seo.language}
      className={`${inter.variable} ${montserrat.variable}`}
    >
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
