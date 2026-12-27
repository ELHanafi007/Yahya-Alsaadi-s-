import type { Metadata } from 'next';
import { SiteHeader, Footer } from '@/components/navigation/site-header';
import { Languages } from '@/components/navigation/language';
import './dealership.css';

export const metadata: Metadata = {
  title: { default: 'Yahya Alsaadi Cars | معرض يحيى السعدي للسيارات', template: '%s · Yahya Alsaadi Cars' },
  description: 'Explore selected cars and visit Yahya Alsaadi Cars in Al Musannah, Oman.',
  icons: { icon: '/alsaadi/logo.png' },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Languages>
          <SiteHeader />
          {children}
          <Footer />
        </Languages>
      </body>
    </html>
  );
}
