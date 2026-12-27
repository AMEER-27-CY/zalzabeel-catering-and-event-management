import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import GalleryPortfolio from '@/components/GalleryPortfolio';
import { Reveal } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Event & Culinary Gallery',
  description:
    'Browse our filterable event portfolio across Weddings and Catering setups.',
};

export default function GalleryPage() {
  return (
    <>
      <section className="wrap py-12 sm:py-16 lg:py-24">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Portfolio &amp; Inspiration
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight sm:mt-5 sm:text-6xl lg:text-7xl">
            Moments, tables &amp; <em>celebrations</em> in frame.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:mt-6 sm:text-base">
            Filter by event category and open any image in full-screen lightbox view to explore our
            weddings, culinary spreads, and event setups.
          </p>
        </Reveal>
      </section>

      <section className="wrap pb-20">
        <GalleryPortfolio />
      </section>

      {/* Event Highlight Reel Section */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-card)] py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Event Highlight Reel
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              Celebration moments in <em>motion.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Watch highlights from our catering preparation, live service counters, floral stage
              styling, and event hospitality in action.
            </p>
            <Link href="/contact#enquiry-form" className="btn-primary mt-7">
              Plan Your Celebration <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="overflow-hidden rounded border border-[var(--line-strong)] bg-[var(--page)] shadow-xl">
            <video
              controls
              playsInline
              preload="metadata"
              aria-label="Zalzabeel Catering & Event Management highlight reel"
              className="max-h-[70svh] w-full bg-black object-contain sm:max-h-[480px]"
            >
              <source src="/videos/portfolio.mp4" type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
