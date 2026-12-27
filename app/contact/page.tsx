import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ContactFormWrapper from '@/components/ContactFormWrapper';
import QuoteForm from '@/components/QuoteForm';
import FaqAccordion from '@/components/FaqAccordion';
import InstagramShowcase from '@/components/InstagramShowcase';
import { faqItems } from '@/lib/data';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact & Event Enquiry',
  description: `Request a custom catering and event quotation from ${siteConfig.businessName}, or reach us via WhatsApp, phone, and email.`,
};

export default function ContactPage() {
  const whatsappHref = getWhatsAppHref();
  const phoneHref = getPhoneHref();

  return (
    <>
      <section className="wrap py-12 sm:py-16 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Contact &amp; Enquiries
            </span>
            <h1 className="mt-4 text-3xl leading-tight sm:mt-5 sm:text-6xl">
              Tell us what you are <em>celebrating.</em>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Share your event date, expected guest count, and culinary or event management needs.
              We will respond with thoughtful menu ideas and a tailored quotation.
            </p>

            <div className="mt-10 space-y-6 border-t border-[var(--line)] pt-8">
              <div className="flex items-start gap-3.5">
                <MessageCircle size={19} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                <div>
                  <strong className="block font-serif text-lg text-[var(--ink)]">WhatsApp</strong>
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--warm)] underline-offset-4 hover:underline"
                    >
                      Start a direct WhatsApp conversation →
                    </a>
                  ) : (
                    <p className="text-xs text-[var(--muted)]">
                      Add <code className="text-[var(--warm)]">NEXT_PUBLIC_WHATSAPP_NUMBER</code>{' '}
                      in <code className="text-[var(--warm)]">.env.local</code> to enable instant
                      WhatsApp chat.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone size={19} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                <div>
                  <strong className="block font-serif text-lg text-[var(--ink)]">Phone</strong>
                  {phoneHref ? (
                    <a
                      href={phoneHref}
                      className="text-sm text-[var(--muted)] hover:text-[var(--warm)]"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  ) : (
                    <p className="text-sm text-[var(--muted)]">{siteConfig.phoneDisplay}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail size={19} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                <div>
                  <strong className="block font-serif text-lg text-[var(--ink)]">Email</strong>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin size={19} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                <div>
                  <strong className="block font-serif text-lg text-[var(--ink)]">
                    Studio &amp; Service Area
                  </strong>
                  <p className="text-sm text-[var(--muted)]">{siteConfig.city}</p>
                  <p className="mt-0.5 text-xs text-[var(--muted)]/80">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram size={19} className="mt-0.5 shrink-0 text-[var(--warm)]" />
                <div>
                  <strong className="block font-serif text-lg text-[var(--ink)]">Instagram</strong>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--muted)] hover:text-[var(--warm)]"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            id="enquiry-form"
            className="rounded border border-[var(--line-strong)] bg-[var(--surface-card)] p-6 shadow-2xl sm:p-10"
          >
            <div className="mb-7 border-b border-[var(--line)] pb-5">
              <span className="eyebrow">Custom Event Quotation</span>
              <h2 className="mt-2 font-serif text-3xl text-[var(--ink)]">
                Share your celebration brief.
              </h2>
              <p className="mt-1.5 text-xs text-[var(--muted)]">
                Fields marked with * are required. No fabricated instant pricing—we quote accurately
                based on your occasion.
              </p>
            </div>

            <Suspense fallback={<QuoteForm />}>
              <ContactFormWrapper />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Google Maps Integration */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-deep)] py-16">
        <div className="wrap">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                Location Map
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl">
                Visit our kitchen &amp; <em>tasting studio.</em>
              </h2>
            </div>
            {siteConfig.googleMapsUrl ? (
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary shrink-0"
              >
                <MapPin size={15} />
                Open in Google Maps
                <ArrowUpRight size={14} />
              </a>
            ) : null}
          </div>

          {siteConfig.googleMapsEmbedUrl ? (
            <div className="overflow-hidden rounded border border-[var(--line-strong)]">
              <iframe
                src={siteConfig.googleMapsEmbedUrl}
                title={`${siteConfig.businessName} location map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full border-0 sm:h-[360px]"
              />
            </div>
          ) : (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded border border-dashed border-[var(--line-strong)] bg-[var(--surface-card)] p-8 text-center">
              <MapPin size={28} className="text-[var(--warm)]" />
              <h3 className="mt-3 font-serif text-2xl text-[var(--ink)]">
                Google Maps Embed Ready
              </h3>
              <p className="mt-2 max-w-lg text-xs leading-relaxed text-[var(--muted)]">
                Set{' '}
                <code className="text-[var(--warm)]">NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL</code> in{' '}
                <code className="text-[var(--warm)]">.env.local</code> (or Vercel Environment
                Variables) with your Google Maps Embed iframe URL to render an interactive map here.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="wrap py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              Answers before we <em>speak.</em>
            </h2>
          </div>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      <InstagramShowcase />
    </>
  );
}
