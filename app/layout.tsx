import './globals.css';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import RouteTransition from '@/components/RouteTransition';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-poppins',
});

// Inter for the home hero's "I am Darshan Suthar" line (and the loading screen's name)
const inter = Inter({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.darshansuthar.me'),
  title: 'Darshan Suthar — Designer. Founder. Host.',
  description:
    "The story of Darshan Suthar — experience designer, founder of teem.fit and PRODUX, and host of Darshan's Diary.",
  // what a shared link shows (the image comes from app/opengraph-image.tsx)
  openGraph: {
    type: 'website',
    siteName: 'Darshan Suthar',
    title: 'Darshan Suthar',
    description: 'Design leader, founder and host, with a decade in fintech and consumer tech.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Darshan Suthar',
    description: 'Design leader, founder and host, with a decade in fintech and consumer tech.',
  },
  icons: {
    icon: [
      { url: '/images/favicon/favicon.ico', sizes: 'any' },
      { url: '/images/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/images/favicon/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
    ],
    apple: [{ url: '/images/favicon/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/images/favicon/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <RouteTransition />
        {children}
      </body>
    </html>
  );
}
