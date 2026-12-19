import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./styles.css"

export const metadata: Metadata = {
  title: "Shiv Construction | Real Estate & Construction in Deoghar",
  description:
    "Explore Deoghar properties and connect with Shiv Construction for buying, selling, renting, or construction support.",
  robots: { follow: false, index: false },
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
        {children}
      </body>
    </html>
  )
}
