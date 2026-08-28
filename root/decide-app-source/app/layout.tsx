import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Decide — Your next move, made clear',
  description: 'A three-minute decision sprint that turns a stuck choice into one concrete next move.',
  openGraph: {
    title: 'Decide',
    description: 'Your next move, made clear.',
    images: [{ url: '/og.png', width: 1680, height: 945, alt: 'Decide — Your next move, made clear.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Decide',
    description: 'Your next move, made clear.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
