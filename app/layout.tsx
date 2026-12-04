import type { Metadata, Viewport } from "next";
import { Figtree, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/app/contexts/ThemeContext";
import { SiteHeader } from "@/app/components/site/SiteHeader";
import { SiteFooter } from "@/app/components/site/SiteFooter";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Misha Chernetsov",
  description: "Personal website and CV",
};

export const viewport: Viewport = {
  themeColor: "#a3a3a3",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="graphite"
      className={`${figtree.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/favicon-48x48.png" sizes="48x48" type="image/png" />
        <link rel="icon" href="/favicon-96x96.png" sizes="96x96" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script defer src="https://cloud.umami.is/script.js" data-website-id="4b8195ad-8e01-4b8c-87c5-852a7ebd4ec6"></script>
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <ThemeProvider>
          <SiteHeader />
          <main className="site-main mx-auto max-w-[1180px] px-4 pb-24 pt-10 sm:px-8 sm:pt-14">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
