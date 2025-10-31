import type { Metadata } from 'next';
import { Poppins, Orbitron, Tomorrow, Zen_Dots } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/context/auth-provider';
import { Toaster } from '@/components/ui/toaster';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['300', '400', '500', '600', '700'],
});

const orbitron = Orbitron({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-orbitron',
  weight: ['400', '700'],
});

const tomorrow = Tomorrow({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-tomorrow',
  weight: ['400', '700'],
});

const zenDots = Zen_Dots({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-zen-dots',
  weight: ['400'],
});

export const metadata: Metadata = {
  title: 'Where My People At',
  description: 'Craft beautiful, lasting digital memorials for your loved ones.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={cn(
          'h-full bg-background font-body antialiased',
          poppins.variable,
          orbitron.variable,
          tomorrow.variable,
          zenDots.variable
        )}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
