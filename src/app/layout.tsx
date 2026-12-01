import type { Metadata } from 'next';
import { Inter_Tight } from 'next/font/google';
import type { ReactNode } from 'react';
import { CartDrawer, CartProvider, Footer, Header, ScrollReveal } from '@dhx/ui';
import '../../lib/ui/theme.css';
import '../../lib/ui/motion.css';
import { PRODUCTS } from '@/content/catalog';
import { COLLECTION_LINKS, SEARCH_HREF } from '@/content/navigation';
import { SITE } from '@/content/site';

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: { default: SITE.brand, template: `%s · ${SITE.brand}` },
  description: SITE.description,
};

const shop = { label: 'Shop now', href: '/collections/all/' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <CartProvider brand={SITE.brand} whatsappNumber={SITE.whatsappNumber} products={PRODUCTS}>
          <Header logo={SITE.logo} categoryLabel="Category" categories={COLLECTION_LINKS} shop={shop} searchHref={SEARCH_HREF} />
          <main>{children}</main>
          <Footer
            logo={SITE.logo}
            note={SITE.footerNote}
            columns={[
              { title: 'Shop', links: COLLECTION_LINKS },
              { title: 'More', links: [{ label: 'Home', href: '/' }, { label: 'Search', href: SEARCH_HREF }] },
            ]}
          />
          <CartDrawer shopHref={shop.href} />
          <ScrollReveal />
        </CartProvider>
      </body>
    </html>
  );
}
