import type { Metadata } from 'next'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'

export const metadata: Metadata = {
  title: 'Alvin Manoj — Cybersecurity Analyst',
  description: 'Portfolio of Alvin Manoj, a seasoned cybersecurity analyst specializing in penetration testing, ethical hacking, digital forensics, and network security.',
  keywords: ['cybersecurity', 'penetration testing', 'ethical hacking', 'digital forensics', 'network security'],
  openGraph: {
    title: 'Alvin Manoj — Cybersecurity Analyst',
    description: 'Securing systems, uncovering vulnerabilities, protecting the digital world.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <CustomCursor />
        <div className="scanline" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
