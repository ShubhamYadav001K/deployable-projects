import type { Metadata } from "next"
import type { ReactNode } from "react"
import { SiteShell } from "./ShivSite"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import "./styles.css"

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: `${SITE_NAME} | Real Estate & Construction in Deoghar`,
  description:
    "Explore Deoghar properties and connect with Shiv Construction for buying, selling, renting, or construction support.",
  icons: { icon: "/favicon.svg" },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-zinc-950 antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
