import type { Metadata } from 'next';
import './globals.css';
import { PublicNav } from '@/components/layout/PublicNav';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Murthy Events — We Create Moments. You Cherish Forever.',
  description:
    'Premium event management for weddings, receptions, birthdays, half saree functions, engagements, corporate and cultural celebrations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-navy-900 font-body text-charcoal-900 antialiased">
        <PublicNav />
        <div className="pt-18">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
