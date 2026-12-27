import { ReactNode } from 'react';
import Photo from './Photo';
import { Reveal } from './MotionPrimitives';
import { siteImages } from '@/lib/images';

interface PageHeroBackdropProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
}

export default function PageHeroBackdrop({
  eyebrow,
  title,
  description,
}: PageHeroBackdropProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--line)] bg-[var(--surface-deep)] py-12 sm:py-16 lg:py-24">
      <div className="absolute inset-0 -z-20">
        <Photo
          src={siteImages.hero.src}
          alt={siteImages.hero.alt}
          priority
          sizes="100vw"
          className="h-full w-full"
        />
      </div>

      {/* Cinematic dark scrim matching the home hero for crisp readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(95deg, rgba(16, 11, 20, 0.92) 0%, rgba(18, 12, 22, 0.8) 52%, rgba(18, 12, 22, 0.56) 100%), linear-gradient(0deg, rgba(16, 11, 20, 0.86) 0%, transparent 50%, rgba(16, 11, 20, 0.4) 100%)',
        }}
      />

      <div className="wrap">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-4xl text-3xl leading-tight text-[#F7F1E8] sm:mt-5 sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E9DFD4]/85 sm:mt-6 sm:text-base">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
