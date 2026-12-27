import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, CalendarClock, Compass, Flower2, Layers, Sparkles } from 'lucide-react';
import Photo from '@/components/Photo';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import { siteImages } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Event Management',
  description:
    'Thoughtful event management for Indian weddings, outdoor receptions, and private family celebrations—covering decor, stage design, and guest flow.',
};

const eventPillars = [
  {
    icon: Flower2,
    title: 'Weddings & Cultural Ceremonies',
    description:
      'Cohesive mandap & stage styling, floral entrance installations, Baraat welcome hospitality, and multi-ritual timeline coordination across Haldi, Mehendi, Muhurtham, and Reception.',
    highlights: [
      'Traditional floral & drapery stage concepts',
      'Guest seating & dining hall flow architecture',
      'Seamless handoff between rituals and feast timings',
    ],
  },
  {
    icon: Compass,
    title: 'Outdoor & Lawn Celebrations',
    description:
      'Self-sufficient open-air setups for farmhouses, resorts, and heritage lawns with marquee planning, lighting, and smooth dining flow.',
    highlights: [
      'Weather-conscious marquee, canopy & seating layouts',
      'Live cooking counters & covered buffet coordination',
      'Ambient festoon lighting & utility logistics',
    ],
  },
  {
    icon: Sparkles,
    title: 'Private Milestones & Family Gatherings',
    description:
      'Warm, personal styling for anniversaries, engagements, sangeet nights, and intimate home dinners designed around your venue and guest list.',
    highlights: [
      'Bespoke theme backdrops & table centrepieces',
      'Curated ambient lighting & lounge seating layouts',
      'Hospitality stewards & welcome-table coordination',
    ],
  },
];

const orchestrationPhases = [
  {
    step: '01',
    title: 'Concept & Venue Walkthrough',
    text: 'We align on occasion style, guest count, venue capacity, power/kitchen access, and aesthetic palette.',
  },
  {
    step: '02',
    title: 'Floor Plan, Menu & Decor Blueprint',
    text: 'Every seating zone, buffet line, stage backdrop, and ritual cue is mapped into one shared run-sheet.',
  },
  {
    step: '03',
    title: 'Vendor & Culinary Alignment',
    text: 'Decorators, florists, AV technicians, and kitchen leads work from a single coordinated timeline.',
  },
  {
    step: '04',
    title: 'Calm On-Site Direction',
    text: 'Our directors oversee setup, welcome, dining flow, and post-event wrap so hosts remain completely present.',
  },
];

export default function EventManagementPage() {
  return (
    <>
      <PageHeroBackdrop
        eyebrow="Event Management"
        title={
          <>
            Every moving part, <em>quietly orchestrated.</em>
          </>
        }
        description="Great celebrations feel effortless to your guests because every stage cue, floral installation, and dining transition has been thoughtfully planned well before the doors open."
      />

      <section className="wrap pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16">
        <Photo
          src={siteImages.banners.eventManagementHero.src}
          alt={siteImages.banners.eventManagementHero.alt}
          label={siteImages.banners.eventManagementHero.label}
          className="aspect-[4/3] w-full rounded sm:aspect-auto sm:h-[460px]"
          priority
        />
      </section>

      <section className="wrap py-16 lg:py-24">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Where We Lead
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl">
            Weddings, outdoor venues &amp; <em>private spaces.</em>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {eventPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="flex flex-col rounded border border-[var(--line)] bg-[var(--surface-card)] p-7"
              >
                <Icon size={24} className="text-[var(--warm)]" />
                <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{pillar.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {pillar.description}
                </p>
                <ul className="mt-6 space-y-2 border-t border-[var(--line)] pt-5 text-xs text-[var(--ink-soft)]">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[var(--warm)]">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface-card)] py-20 lg:py-24">
        <div className="wrap">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                Our Process
              </span>
              <h2 className="mt-4 text-3xl sm:text-5xl">
                From blueprint to <em>final applause.</em>
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock size={15} className="text-[var(--warm)]" /> Single-point coordination
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers size={15} className="text-[var(--warm)]" /> Catering + Decor aligned
              </span>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {orchestrationPhases.map((phase) => (
              <article
                key={phase.step}
                className="rounded border border-[var(--line)] bg-[var(--page)] p-6"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-[var(--warm)]">
                  PHASE {phase.step}
                </span>
                <h3 className="mt-3 font-serif text-xl text-[var(--ink)]">{phase.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{phase.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded border border-[var(--line-strong)] bg-[var(--surface)] p-8">
            <div>
              <h3 className="font-serif text-2xl text-[var(--ink)] sm:text-3xl">
                Planning an upcoming wedding, outdoor feast, or private celebration?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-soft)]/85">
                Book catering alone or combine culinary service with full event coordination.
              </p>
            </div>
            <Link
              href="/contact?category=Event%20Management%20%26%20Full%20Planning#enquiry-form"
              className="btn-primary shrink-0"
            >
              Discuss Event Management <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
