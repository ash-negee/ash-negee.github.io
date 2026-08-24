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
  metadataBase: new URL('https://ashu-frontend-portfolio.ashunegi018.chatgpt.site'),
  title: 'Ashu — Frontend Developer',
  description:
    'Frontend developer building responsive React and TypeScript interfaces.',
  keywords: [
    'Ashu',
    'Frontend Developer',
    'React Developer',
    'TypeScript Developer',
    'Remote Frontend Developer',
  ],
  authors: [{ name: 'Ashu' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://ashu-frontend-portfolio.ashunegi018.chatgpt.site',
    title: 'Ashu — Frontend Developer',
    description: 'Interfaces that hold up at every width.',
    images: [
      {
        url: 'https://ashu-frontend-portfolio.ashunegi018.chatgpt.site/og.png',
        width: 1200,
        height: 630,
        alt: 'Ashu — Frontend Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashu — Frontend Developer',
    description: 'Interfaces that hold up at every width.',
    images: ['https://ashu-frontend-portfolio.ashunegi018.chatgpt.site/og.png'],
  },
  robots: {
    index: true,
    follow: true,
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
