import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// Persian font - Vazirmatn
const vazirmatn = localFont({
  src: [
    {
      path: '../public/fonts/Vazirmatn-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-ExtraBold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../public/fonts/Vazirmatn-Black.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-vazirmatn',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'آکادمی فنی و حرفه‌ای - پلتفرم آموزش آنلاین',
  description: 'پلتفرم جامع آموزش فنی و حرفه‌ای با ویدیوهای آموزشی، آزمون‌های آنلاین، کلاس‌های زنده و مشاوره تحصیلی',
  keywords: 'آموزش فنی، حرفه‌ای، کنکور، ویدیو آموزشی، آزمون آنلاین، مشاوره تحصیلی',
  authors: [{ name: 'تیم آکادمی فنی و حرفه‌ای' }],
  creator: 'آکادمی فنی و حرفه‌ای',
  publisher: 'آکادمی فنی و حرفه‌ای',
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://academy.example.com',
    siteName: 'آکادمی فنی و حرفه‌ای',
    title: 'آکادمی فنی و حرفه‌ای - پلتفرم آموزش آنلاین',
    description: 'پلتفرم جامع آموزش فنی و حرفه‌ای با ویدیوهای آموزشی، آزمون‌های آنلاین، کلاس‌های زنده و مشاوره تحصیلی',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'آکادمی فنی و حرفه‌ای',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'آکادمی فنی و حرفه‌ای - پلتفرم آموزش آنلاین',
    description: 'پلتفرم جامع آموزش فنی و حرفه‌ای با ویدیوهای آموزشی، آزمون‌های آنلاین، کلاس‌های زنده و مشاوره تحصیلی',
    images: ['/images/twitter-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable}`}>
      <body className={`${vazirmatn.className} antialiased bg-gray-50 text-gray-900`}>
        <div id="root" className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}