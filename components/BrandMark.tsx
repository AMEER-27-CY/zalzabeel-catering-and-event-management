import Image from 'next/image';
import { siteImages } from '@/lib/images';
import { siteConfig } from '@/lib/site-config';

interface BrandMarkProps {
  subtitle?: string;
}

export default function BrandMark({ subtitle }: BrandMarkProps) {
  const brandInitial =
    siteConfig.businessName.replace(/^The\s+/i, '').charAt(0).toUpperCase() || 'G';
  const logoSrc = siteImages.logo.src;

  return (
    <>
      {logoSrc ? (
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--warm)] bg-[var(--surface-deep)]">
          <Image
            src={logoSrc}
            alt={`${siteConfig.businessName} logo`}
            fill
            sizes="40px"
            className="object-cover"
          />
        </span>
      ) : (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--warm)] bg-[var(--surface-deep)] font-serif text-xl text-[var(--ink)]">
          {brandInitial}
          <span className="text-[var(--warm)]">.</span>
        </span>
      )}
      <span className="flex min-w-0 flex-col">
        <strong className="font-serif text-xs font-semibold leading-snug tracking-[0.1em] text-[var(--ink)] uppercase sm:text-[15px] sm:tracking-[0.12em]">
          {siteConfig.businessName}
        </strong>
        <small className="truncate text-[9px] tracking-[0.16em] text-[var(--muted)] uppercase sm:tracking-[0.2em]">
          {subtitle || siteConfig.subTagline}
        </small>
      </span>
    </>
  );
}
