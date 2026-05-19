import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SportStream Nav — Free Sports Live Streaming Links | Watch Sports Online',
  description: 'Find free live streaming links for all major sports — Football, Basketball, Soccer, Baseball, Tennis, MMA, F1 and more. Updated daily. No sign-up required.',
  keywords: 'sports streaming, live sports, free streaming, watch sports online, football streaming, basketball streaming, soccer live, NFL live, NBA live, Premier League, UFC live, F1 streaming',
  openGraph: {
    title: 'SportStream Nav — Free Sports Live Streaming',
    description: 'Your #1 destination for free sports live streaming links. All major leagues and events.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SportStream Nav — Free Sports Live Streaming',
    description: 'Find free live streaming links for all major sports.',
  },
  robots: 'index, follow',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-dark-950 text-gray-100">
        {children}
      </body>
    </html>
  )
}
