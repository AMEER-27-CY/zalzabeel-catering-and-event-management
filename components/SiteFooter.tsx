import Link from 'next/link';
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandMark from './BrandMark';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site-config';
import { servicesData } from '@/lib/data';

export default function SiteFooter() {
  const whatsappHref = getWhatsAppHref();
  const phoneHref = getPhoneHref();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface-deep)] text-[var(--ink)]">
      <div className="wrap grid gap-10 py-12 sm:gap-12 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.9fr_1.1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <BrandMark subtitle={siteConfig.tagline} />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
            Thoughtfully crafted catering, regional culinary artistry, and calm event coordination
            for weddings, corporate ZALZABEELs, and family celebrations.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg text-[var(--warm)]">Navigation</h3>
          <ul className="space-y-2.5 text-sm text-[var(--muted)]">
            <li>
              <Link href="/" className="hover:text-[var(--ink)]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[var(--ink)]">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[var(--ink)]">
                Services
              </Link>
            </li>
            <li>
              <Link href="/menus" className="hover:text-[var(--ink)]">
                Catering Menus
              </Link>
            </li>
            <li>
              <Link href="/event-management" className="hover:text-[var(--ink)]">
                Event Management
              </Link>
            </li>
            <li>
              <Link href="/packages" className="hover:text-[var(--ink)]">
                Packages
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-[var(--ink)]">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--ink)]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg text-[var(--warm)]">Services</h3>
          <ul className="space-y-2.5 text-sm text-[var(--muted)]">
            {servicesData.map((service) => (
              <li key={service.id}>
                <Link href={service.href} className="hover:text-[var(--ink)]">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg text-[var(--warm)]">Contact & Location</h3>
          <div className="space-y-3 text-sm text-[var(--muted)]">
            <p className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-1 shrink-0 text-[var(--warm)]" />
              <span>
                {siteConfig.city}
                <br />
                <span className="text-xs text-[var(--muted)]/80">{siteConfig.address}</span>
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={15} className="shrink-0 text-[var(--warm)]" />
              {phoneHref ? (
                <a href={phoneHref} className="hover:text-[var(--ink)]">
                  {siteConfig.phoneDisplay}
                </a>
              ) : (
                <span>{siteConfig.phoneDisplay}</span>
              )}
            </p>
            <p className="flex items-center gap-2.5">
              <Mail size={15} className="shrink-0 text-[var(--warm)]" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--ink)]">
                {siteConfig.email}
              </a>
            </p>
            {whatsappHref ? (
              <p className="flex items-center gap-2.5">
                <MessageCircle size={15} className="shrink-0 text-[var(--warm)]" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
                >
                  WhatsApp Enquiry <ArrowUpRight size={13} />
                </a>
              </p>
            ) : (
              <p className="flex items-center gap-2.5">
                <MessageCircle size={15} className="shrink-0 text-[var(--warm)]" />
                <Link href="/contact#enquiry-form" className="hover:text-[var(--ink)]">
                  Submit an Event Enquiry
                </Link>
              </p>
            )}
            <p className="flex items-center gap-2.5">
              <Instagram size={15} className="shrink-0 text-[var(--warm)]" />
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
              >
                {siteConfig.instagramHandle} <ArrowUpRight size={13} />
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="wrap flex flex-col items-start justify-between gap-3 py-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </span>
          <span>Bespoke Catering · Event Styling · Warm Hospitality</span>
        </div>
      </div>
    </footer>
  );
}
