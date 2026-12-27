import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { MotionProvider } from '@/components/MotionPrimitives';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.businessName} | Luxury Catering & Event Management`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    'Exceptional South Indian, North Indian & multi-cuisine catering paired with thoughtful wedding, private, and outdoor event management.',
  openGraph: {
    type: 'website',
    siteName: siteConfig.businessName,
    title: `${siteConfig.businessName} | Luxury Catering & Event Management`,
    description:
      'Moments to Celebrate. Flavours to Remember. Bespoke catering and thoughtfully managed events for weddings, family celebrations, and private occasions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.businessName} | Luxury Catering & Event Management`,
    description:
      'Exceptional catering and thoughtfully managed events, creating unforgettable experiences for every occasion.',
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('catering-atelier-theme');
    if (saved === 'rose') saved = 'berry';
    if (saved === 'champagne') saved = 'cocoa';
    if (saved === 'midnight' || saved === 'berry' || saved === 'cocoa') {
      document.documentElement.dataset.theme = saved;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="midnight"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <MotionProvider>
          <div className="border-b border-[var(--line)] bg-[var(--surface-deep)] px-3 py-1.5 text-center text-[9px] tracking-[0.14em] text-[var(--ink-soft)]/80 uppercase sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.18em]">
            <span>{siteConfig.subTagline}</span>
            <span className="mx-2 text-[var(--warm)]">·</span>
            <span className="text-[var(--muted)]">{siteConfig.city}</span>
          </div>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
