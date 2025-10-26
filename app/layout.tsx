import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Seailles Limited — Driven by Values. Powered by Expertise.',
  description: 'Seailles licenses original mobile app IP and delivers senior project management consulting across energy and the energy transition in APAC.',
  openGraph: {
    title: 'Seailles Limited',
    description: 'Licensing & consulting platform connecting digital innovation with real‑world execution.',
    url: 'https://www.seailles.com',
    siteName: 'Seailles',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
