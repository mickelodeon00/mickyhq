import React from 'react'
import '@hq/ui/globals.css'
import { Providers } from './providers'

export const metadata = {
  description: 'Micky\'s creative space.',
  title: 'MickyHQ',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}