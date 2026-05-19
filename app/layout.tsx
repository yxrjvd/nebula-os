import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Fraunces } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/shared/SmoothScroll';
import CustomCursor from '@/components/shared/CustomCursor';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-editorial',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nebula OS, AI agents that finish the job',
  description: 'Nebula gives your team autonomous AI workers that plan, execute, and ship. No prompts. No babysitting.',
  keywords: ['AI agents', 'autonomous AI', 'AI platform', 'AI SaaS', 'AI workflow'],
  authors: [{ name: 'Nebula' }],
  openGraph: {
    title: 'Nebula OS, AI agents that finish the job',
    description: 'Autonomous AI workers that plan, execute, and ship.',
    url: 'https://nebula-os.com',
    siteName: 'Nebula OS',
    type: 'website',
    images: ['/images/og/og-default.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nebula OS',
    description: 'AI agents that finish the job.',
    images: ['/images/og/og-default.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <body className="bg-void text-smoke font-body antialiased" suppressHydrationWarning>
        <SmoothScroll />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
