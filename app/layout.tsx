import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google"
import "leaflet/dist/leaflet.css"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { MotionProvider } from "@/components/MotionProvider";
import { Toaster } from "sonner";
import { ConvexClientProvider } from "@/app/ConvexClientProvider";
import { Metadata } from "next";

const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: 'Evolty',
  description: 'Evolty adalah perusahaan teknologi energi yang menyediakan platform berbasis AI untuk memprediksi lokasi optimal, permintaan, utilisasi, dan profitabilitas infrastruktur pengisian kendaraan listrik.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", ibmPlexSans.variable)}
    >
      <head>
        <meta name="apple-mobile-web-app-title" content="Evolty" />
      </head>
      <body>
        <ThemeProvider>
          <ConvexClientProvider>
            <MotionProvider>
              <Toaster />
              {children}
            </MotionProvider>
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
