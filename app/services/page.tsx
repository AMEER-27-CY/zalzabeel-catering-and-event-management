import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import Photo from '@/components/Photo';
import FaqAccordion from '@/components/FaqAccordion';
import { Reveal } from '@/components/MotionPrimitives';
import { faqItems, servicesData } from '@/lib/data';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Catering & Event Services',
  description: `Explore Wedding Catering, Event Management, Private Parties, and Outdoor Catering by ${siteConfig.businessName}.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="wrap py-12 sm:py-16 lg:py-24">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Our Services
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight sm:mt-5 sm:text-6xl lg:text-7xl">
            Every celebration deserves <em>thoughtful hands</em> behind it.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:mt-6 sm:text-base">
            Whether you need traditional Indian wedding catering, end-to-end event coordination, or
            outdoor dining logistics, we shape each service around your guests.
          </p>
        </Reveal>
      </section>

      <section className="wrap divide-y divide-[var(--line)] border-t border-[var(--line-strong)] pb-20">
        {servicesData.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={service.id}
              id={service.id}
              className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-20"
            >
              <div className={isReversed ? 'lg:order-2' : ''}>
                <span className="eyebrow">
                  {service.number} / Service
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl">{service.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {service.fullDescription}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {service.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-soft)]"
                    >
                      <Check size={16} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/contact?category=${encodeURIComponent(service.title)}#enquiry-form`}
                    className="btn-primary !min-h-[42px] !px-5 !text-xs"
                  >
                    Enquire About {service.title} <ArrowUpRight size={15} />
                  </Link>
                  <Link href="/packages" className="editorial-link">
                    Explore Packages
                  </Link>
                </div>
              </div>

              <div className={isReversed ? 'lg:order-1' : ''}>
                <Photo
                  src={service.image.src}
                  alt={service.image.alt}
                  label={service.image.label}
                  className="aspect-[4/3] w-full rounded lg:aspect-auto lg:h-[400px]"
                />
              </div>
            </article>
          );
        })}
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--surface-card)] py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Questions &amp; Answers
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              Helpful details before you <em>enquire.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Still deciding on menu style, vegetarian separation, or guest count ranges? Here is
              how our process works.
            </p>
          </div>
          <FaqAccordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
