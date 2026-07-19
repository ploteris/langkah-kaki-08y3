import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  title: 'Langkah Kaki | Langkah Nyata, Karya Lokal',
  description: 'Merek sepatu lokal dengan desain modern minimalis, kenyamanan premium, dan kualitas pengerjaan terbaik.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-charcoal-950 text-charcoal-100 min-h-screen flex flex-col">
        {/* Skip to Content Link for Screen Readers */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-sand-400 focus:text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-sand-300 rounded-md font-medium transition-all"
        >
          Lewati ke konten utama
        </a>

        <Header />
        
        <main id="main-content" className="flex-grow outline-none">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}