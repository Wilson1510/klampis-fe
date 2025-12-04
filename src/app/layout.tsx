import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { ThemeProvider } from '@/components/layout/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TokoKu - Belanja Online Mudah dan Terpercaya',
  description: 'TokoKu adalah toko online terpercaya yang menyediakan berbagai produk kebutuhan sehari-hari dengan harga terjangkau.',
  keywords: 'toko online, belanja online, e-commerce, indonesia',
  openGraph: {
    title: 'TokoKu - Belanja Online Mudah dan Terpercaya',
    description: 'TokoKu adalah toko online terpercaya yang menyediakan berbagai produk kebutuhan sehari-hari dengan harga terjangkau.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pb-20 md:pb-0">
              {children}
            </main>
            <Footer />
            <MobileBottomNav />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
