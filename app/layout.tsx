import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Iran GeoJSON Map',
  description: 'Interactive map displaying Iran GeoJSON data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
