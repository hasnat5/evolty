import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Evolty",
    short_name: "Evolty",
    description:
      "Evolty adalah perusahaan teknologi energi yang menyediakan platform berbasis AI untuk memprediksi lokasi optimal, permintaan, utilisasi, dan profitabilitas infrastruktur pengisian kendaraan listrik.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00b085",
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
