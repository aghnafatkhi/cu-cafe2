import type {Metadata} from 'next';
import { Fraunces, DM_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CU@CAFE Kota Wisata | Casual Dining Experience',
  description: 'Premium casual dining destination in Kota Wisata offering world cuisine. Deliver the world to your table.',
  openGraph: {
    title: 'CU@CAFE Kota Wisata | Casual Dining Experience',
    description: 'Premium casual dining destination in Kota Wisata offering world cuisine.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CU@CAFE Kota Wisata',
    description: 'Casual Dining Experience - Modern & Chill hang out destination',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="antialiased font-body bg-warm-white text-ink-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
