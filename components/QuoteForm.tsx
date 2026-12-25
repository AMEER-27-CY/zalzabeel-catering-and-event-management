'use client';

import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '@/lib/site-config';

interface QuoteFormProps {
  defaultCategory?: string;
  defaultMessage?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  eventCategory: string;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  cateringRequirements: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const eventCategories = [
  'Wedding Catering & Reception',
  'Event Management & Full Planning',
  'Private Party / Housewarming',
  'Outdoor Catering',
];

const guestCounts = [
  'Below 50 guests',
  '50 – 100 guests',
  '100 – 250 guests',
  '250 – 500 guests',
  '500 – 1,000 guests',
  '1,000+ guests',
];

const cateringOptions = [
  'Traditional South Indian Vegetarian (Banana-Leaf / Buffet)',
  'North Indian & Royal Feast',
  'Multi-Cuisine (Vegetarian + Non-Vegetarian)',
  'Pure Vegetarian & Jain Custom Menu',
  'Live Tiffin / Chaat / Cocktail Snacks',
  'Full Catering + Event Decor & Management',
];

export default function QuoteForm({
  defaultCategory = '',
  defaultMessage = '',
}: QuoteFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    eventCategory: defaultCategory,
    eventDate: '',
    eventLocation: '',
    guestCount: '',
    cateringRequirements: '',
    message: defaultMessage,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'success' | 'error' | null;
    text: string;
    whatsappUrl: string | null;
  }>({ type: null, text: '', whatsappUrl: null });

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function validate(current: FormValues): Partial<Record<keyof FormValues, string>> {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (current.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (current.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid 10-digit or international phone number.';
    }
    if (!EMAIL_RE.test(current.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!current.eventCategory) {
      nextErrors.eventCategory = 'Please choose an event category.';
    }
    if (!current.eventDate) {
      nextErrors.eventDate = 'Please choose an event date.';
    }
    if (current.eventLocation.trim().length < 2) {
      nextErrors.eventLocation = 'Please provide the venue or city.';
    }
    if (!current.guestCount) {
      nextErrors.guestCount = 'Please select the expected guest count.';
    }
    if (!current.cateringRequirements) {
      nextErrors.cateringRequirements = 'Please select your catering requirement.';
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        type: 'error',
        text: 'Please review the highlighted fields before submitting.',
        whatsappUrl: null,
      });
      return;
    }

    setSubmitting(true);
    setSubmitState({ type: null, text: '', whatsappUrl: null });

    const summaryText = [
      `Hello ${siteConfig.businessName}, I would like to request an event quotation.`,
      '',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      `Event Category: ${values.eventCategory}`,
      `Event Date: ${values.eventDate}`,
      `Event Location: ${values.eventLocation.trim()}`,
      `Expected Guests: ${values.guestCount}`,
      `Catering Requirements: ${values.cateringRequirements}`,
      `Additional Notes: ${values.message.trim() || 'None specified'}`,
    ].join('\n');

    const whatsappUrl = getWhatsAppHref(summaryText);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message: string;
        errors?: Partial<Record<keyof FormValues, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitState({
          type: 'error',
          text: data.message || 'Unable to submit your enquiry. Please try again.',
          whatsappUrl,
        });
        return;
      }

      setSubmitState({
        type: 'success',
        text: data.message,
        whatsappUrl,
      });
    } catch {
      setSubmitState({
        type: 'error',
        text: 'Network error while submitting. You can still send your details via WhatsApp or email.',
        whatsappUrl,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full rounded border border-[var(--line-strong)] bg-[var(--surface-deep)] px-3.5 py-3 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--warm)] focus:outline-none sm:text-sm';
  const labelClass = 'block text-xs font-semibold tracking-wide text-[var(--ink-soft)]';
  const errorClass = 'mt-1.5 text-xs text-[#f08c8c]';

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className={labelClass}>
            Customer Name *
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Your full name"
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <p className={errorClass}>{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className={errorClass}>{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <p className={errorClass}>{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-category" className={labelClass}>
            Event Category *
          </label>
          <select
            id="quote-category"
            name="eventCategory"
            value={values.eventCategory}
            onChange={(e) => updateField('eventCategory', e.target.value)}
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.eventCategory)}
          >
            <option value="" disabled>
              Select an event category
            </option>
            {eventCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.eventCategory ? <p className={errorClass}>{errors.eventCategory}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-date" className={labelClass}>
            Event Date *
          </label>
          <input
            id="quote-date"
            name="eventDate"
            type="date"
            min={todayIso}
            value={values.eventDate}
            onChange={(e) => updateField('eventDate', e.target.value)}
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.eventDate)}
          />
          {errors.eventDate ? <p className={errorClass}>{errors.eventDate}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-location" className={labelClass}>
            Event Location *
          </label>
          <input
            id="quote-location"
            name="eventLocation"
            type="text"
            value={values.eventLocation}
            onChange={(e) => updateField('eventLocation', e.target.value)}
            placeholder="City, area, or venue name"
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.eventLocation)}
          />
          {errors.eventLocation ? <p className={errorClass}>{errors.eventLocation}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-guests" className={labelClass}>
            Expected Guest Count *
          </label>
          <select
            id="quote-guests"
            name="guestCount"
            value={values.guestCount}
            onChange={(e) => updateField('guestCount', e.target.value)}
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.guestCount)}
          >
            <option value="" disabled>
              Approximate number of guests
            </option>
            {guestCounts.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
          {errors.guestCount ? <p className={errorClass}>{errors.guestCount}</p> : null}
        </div>

        <div>
          <label htmlFor="quote-catering" className={labelClass}>
            Catering Requirements *
          </label>
          <select
            id="quote-catering"
            name="cateringRequirements"
            value={values.cateringRequirements}
            onChange={(e) => updateField('cateringRequirements', e.target.value)}
            className={`${inputClass} mt-2`}
            aria-invalid={Boolean(errors.cateringRequirements)}
          >
            <option value="" disabled>
              Select cuisine or service format
            </option>
            {cateringOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.cateringRequirements ? (
            <p className={errorClass}>{errors.cateringRequirements}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className={labelClass}>
          Additional Message
        </label>
        <textarea
          id="quote-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tell us about meal sessions (breakfast, lunch, reception), dietary preferences, decor ideas, or timing…"
          className={`${inputClass} mt-2 resize-y`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Preparing Enquiry…
            </>
          ) : (
            <>
              Request Custom Quotation
              <ArrowUpRight size={16} />
            </>
          )}
        </button>
        <p className="text-xs text-[var(--muted)]">
          Custom quotations are tailored to your guest count, cuisine, and venue—never fixed
          generic pricing.
        </p>
      </div>

      {submitState.type ? (
        <div
          role="status"
          className={`rounded border p-4 text-sm ${
            submitState.type === 'success'
              ? 'border-[var(--warm)] bg-[var(--surface)] text-[var(--ink)]'
              : 'border-[#f08c8c]/50 bg-[#3a1f24] text-[#ffd6d6]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {submitState.type === 'success' ? (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--warm)]" />
            ) : (
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-[#f08c8c]" />
            )}
            <div className="space-y-3">
              <p>{submitState.text}</p>
              {submitState.whatsappUrl ? (
                <a
                  href={submitState.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !min-h-[40px] !px-4 !text-xs"
                >
                  <MessageCircle size={15} />
                  Send Prepared Brief on WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
