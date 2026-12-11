import type { Metadata } from 'next';
import { Noto_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StoreProvider } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

const notoSans = Noto_Sans({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-sans',
});

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: `${BRAND.tagline}. HOCO брэндийн Power bank, Bluetooth спикер, утасгүй чихэвч, 65W цэнэглэгч, кабель, ухаалаг байршил тогтоогч болон дагалдах хэрэгслүүд. QPay төлбөр, eBarimt, шуурхай хүргэлт.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${plusJakarta.variable} ${notoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <StoreProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
