'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppHref } from '@/lib/site-config';

export default function FloatingWhatsApp() {
  const href = getWhatsAppHref(
    'Hello! I am visiting your website and would like to enquire about catering and event planning.'
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-[var(--warm)] bg-[var(--surface-deep)] text-xs font-semibold text-[var(--ink)] shadow-2xl transition-transform hover:-translate-y-0.5 hover:bg-[var(--surface)] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-[#0d1911]">
          <MessageCircle size={16} />
        </span>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact#enquiry-form"
      aria-label="Enquire about your event"
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-[var(--warm)] bg-[var(--surface-deep)] text-xs font-semibold text-[var(--ink)] shadow-2xl transition-transform hover:-translate-y-0.5 hover:bg-[var(--surface)] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
    >
      <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--warm)] text-[var(--on-warm)]">
        <MessageCircle size={16} />
      </span>
      <span className="hidden sm:inline">Enquire Now</span>
    </Link>
  );
}
