'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Photo from './Photo';
import { siteImages } from '@/lib/images';
import { siteConfig } from '@/lib/site-config';

const EASE = [0.19, 1, 0.22, 1] as const;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[540px] flex-col justify-between overflow-hidden bg-[var(--surface-deep)] sm:min-h-[640px] lg:min-h-[calc(100svh-112px)]"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <Photo
          src={siteImages.hero.src}
          alt={siteImages.hero.alt}
          priority
          sizes="100vw"
          className="h-full w-full"
        />
      </motion.div>

      {/* Cinematic dark scrim for editorial readability across all themes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(95deg, rgba(16, 11, 20, 0.92) 0%, rgba(18, 12, 22, 0.78) 46%, rgba(18, 12, 22, 0.42) 100%), linear-gradient(0deg, rgba(16, 11, 20, 0.85) 0%, transparent 45%, rgba(16, 11, 20, 0.35) 100%)',
        }}
      />

      <div className="wrap flex flex-1 items-center py-12 sm:py-20 lg:py-28">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow"
            >
              <span className="eyebrow-line" />
              {siteConfig.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
              className="mt-5 text-[38px] leading-[1.06] tracking-[-0.03em] text-[#F7F1E8] sm:mt-6 sm:text-6xl sm:leading-[0.98] sm:tracking-[-0.04em] lg:text-[78px]"
            >
              Moments to Celebrate.{' '}
              <em className="block sm:inline">Flavours to Remember.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[#E9DFD4]/85 sm:mt-6 sm:text-lg"
            >
              Exceptional catering and thoughtfully managed events, creating unforgettable
              experiences for every occasion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Link href="/contact#enquiry-form" className="btn-primary w-full sm:w-auto">
                Plan Your Event
                <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/services"
                className="btn-secondary w-full !border-white/30 !text-[#F7F1E8] hover:!border-[var(--warm)] hover:!text-[var(--warm)] sm:w-auto"
              >
                Explore Our Experiences
              </Link>
            </motion.div>
          </div>

          {/* Circular Founder & CEO Portrait Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
            className="flex flex-col items-center lg:justify-self-end"
          >
            <Link
              href="/about"
              className="group relative flex flex-col items-center text-center focus:outline-none"
              title={siteImages.founderPortrait.label}
            >
              <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-[var(--warm)] bg-[var(--surface-deep)] p-1 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:h-44 sm:w-44">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={siteImages.founderPortrait.src}
                    alt={siteImages.founderPortrait.alt}
                    fill
                    sizes="(max-width: 640px) 128px, 176px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <span className="relative z-10 -mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--warm)] bg-[var(--surface-deep)] px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-[var(--warm)] uppercase shadow-lg">
                {siteConfig.founderTitle}
              </span>

              {siteConfig.founderName ? (
                <span className="mt-2 font-serif text-base text-[#F7F1E8]">
                  {siteConfig.founderName}
                </span>
              ) : null}
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-white/15 bg-black/25 backdrop-blur-[2px]">
        <div className="wrap flex items-center justify-between gap-4 py-4 text-[11px] tracking-[0.16em] text-[#E9DFD4]/75 uppercase">
          <span className="tabular-nums-label text-[var(--warm)]">01 / Curated Hospitality</span>
          <span className="hidden md:inline">
            Weddings · Event Management · Private &amp; Outdoor Celebrations
          </span>
          <a
            href="#services"
            className="group inline-flex items-center gap-1.5 text-[#F7F1E8] transition-colors hover:text-[var(--warm)]"
          >
            Scroll to explore{' '}
            <ArrowDown
              size={13}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
