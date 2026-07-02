import type { Metadata } from 'next';
import { Playfair_Display, Cormorant_Garamond, Lato } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Prato Corner – Fine Dining Italian | Brașov',
  description:
    'Bucătărie italiană de excepție în inima Brașovului. Ingrediente premium, rețete autentice, atmosferă elegantă. AFI Mall, Bdul 15 Noiembrie 78.',
  keywords: 'restaurant italian brasov, fine dining brasov, prato corner afi mall, pasta pizza brasov premium',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${playfair.variable} ${cormorant.variable} ${lato.variable}`}>
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
