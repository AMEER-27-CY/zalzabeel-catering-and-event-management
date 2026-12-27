import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react';
import Photo from '@/components/Photo';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import FaqAccordion from '@/components/FaqAccordion';
import { faqItems, packageTiers } from '@/lib/data';
import { siteImages } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Customisable Packages',
  description:
    'Explore customisable wedding catering, intimate gathering, and outdoor event packages tailored to your guest count.',
};

export default function PackagesPage() {
  return (
    <>
      <PageHeroBackdrop
        eyebrow="Packages & Formats"
        title={
          <>
            Tailored packages, never <em>one-size-fits-all</em> pricing.
          </>
        }
        description="Every celebration has its own rhythm, guest count, and culinary expectations. Choose a package direction below as your starting framework, and we will prepare a transparent, itemised custom quotation."
      />

      <section className="wrap pt-12 pb-16 lg:pt-16">
        <div className="grid items-center gap-10 overflow-hidden rounded border border-[var(--line)] bg-[var(--surface-card)] lg:grid-cols-2">
          <Photo
            src={siteImages.banners.packagesHero.src}
            alt={siteImages.banners.packagesHero.alt}
            label={siteImages.banners.packagesHero.label}
            className="aspect-square w-full sm:aspect-auto sm:h-[380px]"
            priority
          />
          <div className="p-7 sm:p-10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[var(--warm)] uppercase">
              <SlidersHorizontal size={14} /> Built Around Your Brief
            </span>
            <h2 className="mt-3 font-serif text-3xl text-[var(--ink)]">
              Why we quote per celebration instead of listing fixed prices.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Per-plate rates depend on menu course count, live stations, pure vegetarian vs.
              multi-cuisine separation, banana-leaf vs. buffet service, and event management scope.
              Requesting a custom quote ensures you never pay for dishes or services you do not need.
            </p>
            <Link href="/contact#enquiry-form" className="btn-primary mt-6">
              Request Custom Quotation <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap pb-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {packageTiers.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded border border-[var(--line-strong)] bg-[var(--surface-card)] p-7 sm:p-9"
            >
              <div>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--warm)] uppercase">
                  {pkg.badge}
                </span>
                <h2 className="mt-2 font-serif text-3xl text-[var(--ink)]">{pkg.title}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">{pkg.subtitle}</p>
                <p className="mt-4 inline-block rounded bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-soft)]">
                  {pkg.idealFor}
                </p>

                <div className="mt-6 border-t border-[var(--line)] pt-5">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[var(--warm)] uppercase">
                    Core Inclusions
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {pkg.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-soft)]"
                      >
                        <Check size={16} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--line)] pt-5">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                    Customisable Add-Ons
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-[var(--muted)]">
                    {pkg.customisableOptions.map((opt) => (
                      <li key={opt} className="flex items-start gap-2">
                        <span className="text-[var(--warm)]">+</span>
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--line)] pt-5">
                <Link
                  href={`/contact?package=${encodeURIComponent(pkg.title)}#enquiry-form`}
                  className="btn-primary w-full sm:w-auto"
                >
                  Enquire About This Package <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--surface-card)] py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Package FAQs
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              Clarity before you <em>confirm.</em>
            </h2>
          </div>
          <FaqAccordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
