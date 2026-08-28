import type { Metadata } from 'next';
import { Fraunces, DM_Sans } from 'next/font/google';
import { siteConfig } from '@/config/site';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: true,
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "CU@CAFE Kota Wisata | Cafe & Casual Dining Cibubur",
    template: "%s | CU@CAFE Kota Wisata",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    title: "CU@CAFE Kota Wisata | Cafe & Casual Dining Cibubur",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "CU@CAFE Kota Wisata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CU@CAFE Kota Wisata | Cafe & Casual Dining Cibubur",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="antialiased font-body bg-warm-white text-ink-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
