import { NextResponse } from 'next/server';

interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  eventCategory: string;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  cateringRequirements: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const eventCategory = (body.eventCategory || '').trim();
    const eventDate = (body.eventDate || '').trim();
    const eventLocation = (body.eventLocation || '').trim();
    const guestCount = (body.guestCount || '').trim();
    const cateringRequirements = (body.cateringRequirements || '').trim();
    const message = (body.message || '').trim();

    const errors: Record<string, string> = {};

    if (name.length < 2) errors.name = 'Please enter your full name.';
    if (phone.replace(/\D/g, '').length < 8) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
    if (!eventCategory) errors.eventCategory = 'Please select an event category.';
    if (!eventDate) errors.eventDate = 'Please select your preferred event date.';
    if (eventLocation.length < 2) errors.eventLocation = 'Please enter the city or venue.';
    if (!guestCount) errors.guestCount = 'Please select an expected guest count.';
    if (!cateringRequirements) {
      errors.cateringRequirements = 'Please select your catering requirements.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Please check the highlighted fields.', errors },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
    let storedInDatabase = false;

    if (supabaseUrl && supabaseKey) {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Prefer: 'return=minimal',
      };
      if (supabaseKey.startsWith('eyJ')) {
        headers.Authorization = `Bearer ${supabaseKey}`;
      }

      const response = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/enquires`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          customer_name: name,
          phone,
          email,
          event_category: eventCategory,
          event_date: eventDate,
          event_location: eventLocation,
          guest_count: guestCount,
          catering_requirements: cateringRequirements,
          additional_message: message || null,
        }),
      });

      if (!response.ok) {
        const errorDetail = await response.text();
        console.error('Supabase enquiry insert failed:', response.status, errorDetail);
        return NextResponse.json(
          {
            ok: false,
            message:
              process.env.NODE_ENV === 'development'
                ? `Database error (${response.status}): ${errorDetail}`
                : 'We could not save your enquiry to the database right now. Please try WhatsApp or email directly.',
          },
          { status: 502 }
        );
      }

      storedInDatabase = true;
    }

    return NextResponse.json({
      ok: true,
      storedInDatabase,
      message: storedInDatabase
        ? 'Your event enquiry has been recorded. Our hospitality coordinator will reach out shortly.'
        : 'Your event brief has been validated and prepared. Send via WhatsApp below or configure Supabase in .env.local for direct database storage.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid enquiry request. Please try again.' },
      { status: 400 }
    );
  }
}
