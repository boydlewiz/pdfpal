import type React from "react"
import { BannerAd } from "@/components/banner-ad"
import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PDFPal - Free PDF Tools That Work in Your Browser",
  description:
    "Free, private PDF tools that work entirely in your browser. Merge, split, compress, rotate, convert PDFs and more without uploading files. 100% private and secure.",
  keywords: [
    "PDF",
    "merge PDF",
    "split PDF",
    "compress PDF",
    "rotate PDF",
    "PDF to Word",
    "PDF to image",
    "privacy",
    "browser tools",
    "free PDF tools",
    "PDFPal",
  ],
  generator: "v0.app",
  openGraph: {
    title: "PDFPal - Free PDF Tools That Work in Your Browser",
    description: "Merge, split, compress, rotate, and convert PDFs with complete privacy. No uploads, no accounts.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {/* Adsterra 728x90 Banner - now a client component for event handler support */}
        <BannerAd />
        <Analytics />
      </body>
    </html>
  )
}
