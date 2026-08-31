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

export function generateMetadata(): Metadata {
  return {
    title: 'Evolty',
    description: 'Evolty adalah perusahaan teknologi energi yang menyediakan platform berbasis AI untuk memprediksi lokasi optimal, permintaan, utilisasi, dan profitabilitas infrastruktur pengisian kendaraan listrik.',
    generator: 'Next.js',
    applicationName: 'Evolty',
    referrer: 'origin-when-cross-origin',
    keywords: ['Electric Vehicle', 'Charging Infrastructure', 'Software', 'location intelligence', 'AI', 'EV', 'EVSE', 'EV Charging Station', 'EV Charging Infrastructure', 'EV Charging Network', 'EV Charging Software', 'EV Charging Solutions', 'EV Charging Technology', 'location based services', 'EVSE management', 'EVSE optimization', 'EVSE analytics', 'EVSE monitoring', 'EVSE performance', 'EVSE utilization', 'EVSE demand forecasting', 'EVSE profitability analysis'],
    authors: [{ name: 'Jessica Cheryl Ganda Atmadja' }, { name: 'Hasnat Ferdiananda', url: 'https://www.linkedin.com/in/hasnatf/' }],
    creator: 'Hasnat Ferdiananda',
    publisher: 'Hasnat Ferdiananda',
    metadataBase: new URL('https://evolty.tech'),
    openGraph: {
      title: 'Evolty',
      description: 'Platform berbasis AI untuk memprediksi lokasi optimal, permintaan, utilisasi, dan profitabilitas infrastruktur pengisian kendaraan listrik',
      url: 'https://evolty.tech',
      siteName: 'Evolty',
      type: 'website',
    },
    appleWebApp: {
      title: 'Evolty',
      statusBarStyle: 'default',
    }
  }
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
