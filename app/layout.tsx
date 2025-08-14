import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  preload: true,
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  preload: true,
})

export const metadata: Metadata = {
  title: "Servify Home Services - Professional Home Solutions | Call 9022747415",
  description:
    "Professional pest control, electrician, plumbing, and cleaning services. Licensed professionals available 24/7. Call 9022747415 for free quote.",
  keywords: "home services, pest control, electrician, plumbing, cleaning, professional services, 9022747415",
  authors: [{ name: "Servify Home Services" }],
  creator: "Servify Home Services",
  publisher: "Servify Home Services",
  robots: "index, follow",
  openGraph: {
    title: "Servify Home Services - Professional Home Solutions",
    description: "Professional pest control, electrician, plumbing, and cleaning services. Call 9022747415",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servify Home Services - Professional Home Solutions",
    description: "Professional home services you can trust. Call 9022747415",
  },
  viewport: "width=device-width, initial-scale=1",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0d9488" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
