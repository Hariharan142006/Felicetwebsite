import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation/Navigation';
import Footer from '@/components/Footer/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import PageTransition from '@/components/PageTransition';
import ThemeProvider from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'Felicet — Workplace Technology Consultancy',
    template: '%s | Felicet',
  },
  description:
    'Felicet is a premier workplace technology consultancy with 70+ years of collective experience. Delivering AV, IT Infrastructure, Data Centers, Construction, Wind Energy, and Smart Building solutions across India.',
  keywords: ['workplace technology', 'AV systems', 'IT infrastructure', 'data centers', 'construction', 'wind energy', 'smart buildings', 'India', 'Chennai'],
  openGraph: {
    type: 'website',
    siteName: 'Felicet',
    title: 'Felicet — Workplace Technology Consultancy',
    description: '70+ years of collective expertise in AV, IT Infrastructure, Data Centers, Construction, and Wind Energy solutions across India.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScroll>
            <Navigation />
            <main style={{ paddingTop: 'var(--nav-height)' }}>
              <PageTransition>
                {children}
              </PageTransition>
            </main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
