'use client';

import { useSearchParams } from 'next/navigation';
import QuoteForm from './QuoteForm';

export default function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const packageParam = searchParams.get('package') || '';

  const defaultMessage = packageParam
    ? `Interested in customising the "${packageParam}" package.`
    : '';

  return (
    <QuoteForm
      defaultCategory={categoryParam}
      defaultMessage={defaultMessage}
    />
  );
}
