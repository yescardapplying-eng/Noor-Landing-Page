import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { GtmProvider } from '@/components/GtmProvider';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-main',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const shouldNoIndex = process.env.NEXT_PUBLIC_NOINDEX === 'true';

export const metadata: Metadata = {
  title: 'Website Design Services from ₹3,999 | Noor Web',
  description:
    'Get a professional, mobile-friendly business website with affordable website packages from Noor Web. Explore our portfolio and request a free website quotation.',
  icons: {
    icon: '/images/favicon.svg',
  },
  robots: shouldNoIndex ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    title: 'Website Design Services from ₹3,999 | Noor Web',
    description:
      'Modern Websites. Affordable Pricing. Built for Your Business. Explore website packages and request a free website quotation from Noor Web.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#07090e] text-[#f8fafc] antialiased">
        <GtmProvider>{children}</GtmProvider>
      </body>
    </html>
  );
}
