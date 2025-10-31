import type { Metadata } from 'next';
import { Poppins, Orbitron } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/context/auth-provider';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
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


export const metadata: Metadata = {
  title: 'Eternal Echoes',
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
          orbitron.variable
        )}
      >
        <div id="background-wrap">
          <div className="particle" style={{top: '20%', left: '10%', width: '10px', height: '10px'}}></div>
          <div className="particle" style={{top: '50%', left: '80%', width: '7px', height: '7px'}}></div>
          <div className="particle" style={{top: '80%', left: '30%', width: '12px', height: '12px'}}></div>
          <div className="particle" style={{top: '10%', left: '90%', width: '5px', height: '5px'}}></div>
          <div className="particle" style={{top: '90%', left: '5%', width: '8px', height: '8px'}}></div>
        </div>
        <AuthProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
