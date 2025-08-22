import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Digit Ads - Creamos anuncios que convierten',
  description: 'Agencia de marketing digital especializada en video ads, social media marketing y Google & Meta Ads. Maximiza tu ROI con estrategias creativas que generan resultados.',
  keywords: 'marketing digital, video ads, social media, Google Ads, Meta Ads, ROI, conversiones',
  authors: [{ name: 'Digit Ads' }],
  creator: 'Digit Ads',
  publisher: 'Digit Ads',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://digit-ads.com'),
  openGraph: {
    title: 'Digit Ads - Creamos anuncios que convierten',
    description: 'Agencia de marketing digital especializada en video ads, social media marketing y Google & Meta Ads.',
    url: 'https://digit-ads.com',
    siteName: 'Digit Ads',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Digit Ads - Marketing Digital',
      },
    ],
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digit Ads - Creamos anuncios que convierten',
    description: 'Agencia de marketing digital especializada en video ads, social media marketing y Google & Meta Ads.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} bg-dark-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
