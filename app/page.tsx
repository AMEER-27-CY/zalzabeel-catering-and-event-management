import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Quote, Sparkles } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import Photo from '@/components/Photo';
import GalleryPortfolio from '@/components/GalleryPortfolio';
import InstagramShowcase from '@/components/InstagramShowcase';
import { Reveal, ImageReveal, ParallaxMedia } from '@/components/MotionPrimitives';
import {
  servicesData,
  signatureCuisines,
  whyChooseUsItems,
  testimonialPlaceholders,
} from '@/lib/data';
import { siteImages } from '@/lib/images';
import { getWhatsAppHref, siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: `${siteConfig.businessName} | Luxury Catering & Event Management`,
  description:
    'Moments to Celebrate. Flavours to Remember. Exceptional Indian wedding catering, South Indian feasts, outdoor hospitality, and bespoke event management.',
};

export default function HomePage() {
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.businessName}, I would like to discuss catering and event management for an upcoming celebration.`
  );

  return (
    <>
      <HeroSection />

      {/* Editorial Brand Strip */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-6">
        <div className="wrap flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-[var(--warm)] uppercase">
            More Than a Menu
          </span>
          <p className="font-serif text-xl italic text-[var(--ink)] sm:text-2xl">
            Thoughtful food, calm coordination, and an atmosphere your guests will remember.
          </p>
          <Sparkles size={18} className="hidden text-[var(--warm)] sm:block" aria-hidden="true" />
        </div>
      </section>

      {/* Section C: 6 Image-Led Services */}
      <section id="services" className="wrap py-14 sm:py-20 lg:py-28">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              01 / What We Do
            </span>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Crafted for every <em>occasion</em> worth gathering for.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {servicesData.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <article className="editorial-card group flex h-full flex-col overflow-hidden rounded">
                <Link href={service.href} className="block">
                  <Photo
                    src={service.image.src}
                    alt={service.image.alt}
                    label={service.image.label}
                    className="aspect-[16/10] w-full sm:aspect-[5/3]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs tracking-[0.16em] text-[var(--warm)] uppercase">
                    <span>{service.number} / Service</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-[var(--ink)]">
                    <Link href={service.href} className="hover:text-[var(--warm)]">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4">
                    <Link
                      href={`/contact?category=${encodeURIComponent(service.title)}#enquiry-form`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--warm)] hover:text-[var(--ink)]"
                    >
                      Enquire Now <ArrowUpRight size={14} />
                    </Link>
                    <Link
                      href={service.href}
                      className="text-xs text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      View details →
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Story Interlude */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-card)] py-14 sm:py-20 lg:py-28">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ImageReveal className="relative pb-8 pr-6 sm:pb-10 sm:pr-14">
            <ParallaxMedia
              offset={28}
              className="aspect-[4/3] w-full rounded sm:aspect-auto sm:h-[440px] lg:h-[460px]"
            >
              <Photo
                src={siteImages.storyMain.src}
                alt={siteImages.storyMain.alt}
                label={siteImages.storyMain.label}
                className="h-full w-full"
              />
            </ParallaxMedia>
            <div className="absolute bottom-0 right-0 z-10 w-28 overflow-hidden rounded border-4 border-[var(--surface-card)] shadow-2xl sm:w-52">
              <Photo
                src={siteImages.storyAccent.src}
                alt={siteImages.storyAccent.alt}
                className="aspect-square w-full sm:aspect-[4/3]"
              />
            </div>
          </ImageReveal>

          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              02 / Our Philosophy
            </span>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Hospitality is felt in the <em>warmth</em> behind every detail.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              A memorable event is never just about what is placed on the plate or the backdrop
              behind the stage. It is how warmly elders are greeted, how smoothly guests move from
              welcome drink to dining hall, and how authentic every regional spice tastes.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              By uniting seasoned culinary teams with attentive event planners under one roof, we
              remove the friction of coordinating separate vendors—leaving you free to savour your
              celebration.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/about" className="editorial-link">
                Read Our Story <ArrowUpRight size={15} />
              </Link>
              <Link href="/packages" className="editorial-link">
                Explore Custom Packages <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section D: Signature Catering Showcase */}
      <section className="wrap py-14 sm:py-20 lg:py-28">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            03 / Signature Catering
          </span>
          <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            From heritage banana-leaf feasts to <em>contemporary buffets.</em>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Every menu is shaped around your ceremony, regional traditions, dietary needs, and
            service format.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {signatureCuisines.map((cuisine, index) => (
            <Reveal key={cuisine.id} delay={index * 0.05}>
              <article className="editorial-card flex h-full flex-col overflow-hidden rounded">
                <Photo
                  src={cuisine.image.src}
                  alt={cuisine.image.alt}
                  label={cuisine.image.label}
                  className="aspect-[4/3] w-full sm:aspect-[16/10]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--warm)] uppercase">
                    {cuisine.number} / {cuisine.subtitle}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-[var(--ink)]">{cuisine.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                    {cuisine.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-soft)]">
                    {cuisine.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-[var(--warm)]">✦</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/menus" className="btn-secondary">
            Explore Full Catering Menu Catalogue <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Section E: Filterable Event Portfolio + Lightbox */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-deep)] py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                04 / Event Portfolio
              </span>
              <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Spaces, tables &amp; <em>celebrations.</em>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Link href="/gallery" className="editorial-link">
                Open Full Gallery <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <GalleryPortfolio maxItems={6} />
        </div>
      </section>

      {/* Section F: Why Choose Us */}
      <section className="wrap py-14 sm:py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              05 / Why Choose Us
            </span>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Dependable standards from <em>first tasting</em> to final farewell.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Instead of making inflated claims, we focus on the practical pillars that earn real
              trust from families and celebration hosts.
            </p>
            <Link href="/event-management" className="btn-secondary mt-8">
              See How We Manage Events <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line-strong)]">
            {whyChooseUsItems.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.04}>
                <div className="grid grid-cols-[44px_1fr] gap-4 py-5 sm:gap-6">
                  <span className="pt-1 text-xs font-semibold tracking-[0.14em] text-[var(--warm)]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-[var(--ink)] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section G: Client Words */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-card)] py-14 sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                06 / Client Words
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">
                Trusted words from <em>families &amp; hosts.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonialPlaceholders.map((item, idx) => (
              <Reveal key={item.slotLabel} delay={idx * 0.06}>
                <article className="editorial-card flex h-full flex-col justify-between rounded bg-[var(--page)] p-7">
                  <div>
                    <span className="tabular-nums-label inline-block rounded bg-[var(--surface)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[var(--warm)] uppercase">
                      {item.slotLabel}
                    </span>
                    <Quote size={20} className="mt-4 text-[var(--accent)]" aria-hidden="true" />
                    <p className="mt-3 text-sm italic leading-relaxed text-[var(--ink-soft)]">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[var(--line)] pt-4">
                    <p className="text-xs font-semibold text-[var(--ink)]">{item.occasion}</p>
                    <p className="mt-0.5 text-[11px] text-[var(--muted)]">{item.attribution}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <InstagramShowcase />

      {/* Section H: Final Call to Action */}
      <section className="border-t border-[var(--line)] bg-[var(--surface)] py-14 sm:py-20 lg:py-28">
        <div className="wrap mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Begin Planning
            </span>
            <h2 className="mt-5 text-3xl leading-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Make Your Next Celebration <em>Extraordinary.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink-soft)]/85 sm:text-base">
              Share your event date, expected guest count, and culinary vision. We will craft a
              tailored proposal built around your celebration.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link href="/contact#enquiry-form" className="btn-primary w-full sm:w-auto">
                Request Event Quotation <ArrowUpRight size={17} />
              </Link>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full sm:w-auto"
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </a>
              ) : (
                <Link href="/contact" className="btn-secondary w-full sm:w-auto">
                  <MessageCircle size={17} />
                  WhatsApp &amp; Contact Details
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
