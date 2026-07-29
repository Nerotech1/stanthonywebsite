import './globals.css';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  title: 'St. Anthony Catholic Church AIT Alagbado | Lagos, Nigeria',
  description:
    'St. Anthony Catholic Church, AIT Alagbado, Lagos. A welcoming community of faith, worship, and service. Mass times, sacraments, ministries, and more.',
  openGraph: {
    title: 'St. Anthony Catholic Church AIT Alagbado | Lagos, Nigeria',
    description:
      'A welcoming community of faith, worship, and service.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream font-serif antialiased">
        <AuthProvider>
          <SiteHeader />
          <main className="min-h-[calc(100vh-8rem)]">{children}</main>
          <SiteFooter />
        </AuthProvider>
      </body>
    </html>
  );
}
