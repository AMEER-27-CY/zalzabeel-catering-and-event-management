import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Photo from '@/components/Photo';
import MenuExplorer from '@/components/MenuExplorer';
import { Reveal } from '@/components/MotionPrimitives';
import { signatureCuisines } from '@/lib/data';
import { siteImages } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Catering Menus',
  description:
    'Browse Traditional South Indian, North Indian, Multi-Cuisine, Wedding, and Special Catering Menu collections crafted around your guests.',
};

export default function MenusPage() {
  return (
    <>
      <section className="wrap py-12 sm:py-16 lg:py-24">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Catering Menus
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight sm:mt-5 sm:text-6xl lg:text-7xl">
            Curated for your table. <em>Rooted in flavour.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:mt-6 sm:text-base">
            Every menu below serves as a flexible starting point. We tailor spice levels, regional
            specialties, Jain/Sattvic preferences, and live counters around your celebration.
          </p>
        </Reveal>
      </section>

      <section className="wrap pb-16">
        <div className="relative overflow-hidden rounded border border-[var(--line)]">
          <Photo
            src={siteImages.banners.menusHero.src}
            alt={siteImages.banners.menusHero.alt}
            label={siteImages.banners.menusHero.label}
            className="aspect-[4/3] w-full sm:aspect-auto sm:h-[440px]"
            priority
          />
          <div className="border-t border-[var(--line)] bg-[var(--surface-card)] p-6 sm:absolute sm:bottom-0 sm:right-0 sm:max-w-md sm:border-l">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--warm)] uppercase">
              Tailored Culinary Planning
            </span>
            <p className="mt-2 font-serif text-xl text-[var(--ink)]">
              Pure Vegetarian, Non-Vegetarian, and Multi-Ritual Wedding Menus planned to order.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap py-12 lg:py-20">
        <div className="mb-10">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Interactive Menu Catalogue
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl">
            Explore our <em>signature</em> culinary collections.
          </h2>
        </div>
        <MenuExplorer />
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--surface-card)] py-20">
        <div className="wrap">
          <div className="mb-12 max-w-2xl">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Three Signature Formats
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl">
              From banana-leaf sadyas to <em>special occasion</em> boxes.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {signatureCuisines.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded border border-[var(--line)] bg-[var(--page)]"
              >
                <Photo
                  src={item.image.src}
                  alt={item.image.alt}
                  label={item.image.label}
                  className="aspect-[4/3] w-full sm:aspect-[16/10]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--warm)] uppercase">
                    {item.number} / {item.subtitle}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded border border-[var(--line-strong)] bg-[var(--surface)] p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-2xl text-[var(--ink)] sm:text-3xl">
                Ready to build your custom menu?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-soft)]/80">
                Tell us your event date and guest count to receive a tailored menu proposal.
              </p>
            </div>
            <Link href="/contact#enquiry-form" className="btn-primary shrink-0">
              Request Menu Consultation <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
