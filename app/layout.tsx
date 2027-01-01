import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { MotionProvider, ScrollProgressRail } from '@/components/MotionPrimitives';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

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
      className={`${dmSans.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only fixed left-4 top-4 z-[60] rounded bg-[var(--warm)] px-4 py-2 text-xs font-semibold text-[var(--on-warm)] focus:not-sr-only"
          >
            Skip to main content
          </a>
          <ScrollProgressRail />
          <div className="border-b border-[var(--line)] bg-[var(--surface-deep)] px-3 py-1.5 text-center text-[9px] tracking-[0.14em] text-[var(--ink-soft)]/80 uppercase sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.18em]">
            <span>{siteConfig.subTagline}</span>
            <span className="mx-2 text-[var(--warm)]">·</span>
            <span className="text-[var(--muted)]">{siteConfig.city}</span>
          </div>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
