'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Photo from './Photo';
import { galleryCategories, galleryItems, GalleryItem } from '@/lib/data';

interface GalleryPortfolioProps {
  maxItems?: number;
}

export default function GalleryPortfolio({
  maxItems,
}: GalleryPortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory);
    return maxItems ? base.slice(0, maxItems) : base;
  }, [activeCategory, maxItems]);

  const currentIndex = useMemo(() => {
    if (!lightboxItem) return -1;
    return filteredItems.findIndex((item) => item.id === lightboxItem.id);
  }, [filteredItems, lightboxItem]);

  const showPrev = useCallback(() => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[prevIdx]);
  }, [filteredItems, currentIndex]);

  const showNext = useCallback(() => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  }, [filteredItems, currentIndex]);

  useEffect(() => {
    if (!lightboxItem) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setLightboxItem(null);
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, showPrev, showNext]);

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filter event portfolio by category"
      >
        {galleryCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-[var(--warm)] bg-[var(--warm)] text-[var(--on-warm)]'
                  : 'border-[var(--line-strong)] bg-[var(--surface-card)] text-[var(--muted)] hover:border-[var(--warm)] hover:text-[var(--ink)]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded border border-[var(--line)] bg-[var(--surface-card)] transition-colors hover:border-[var(--line-strong)]"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(item)}
              className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--warm)]"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <Photo
                src={item.image.src}
                alt={item.image.alt}
                label={item.image.label}
                className="aspect-[4/3] w-full"
              />
              <span className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/60 text-white opacity-80 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <Expand size={15} />
              </span>
            </button>
            <div className="p-5">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--warm)] uppercase">
                {item.category}
              </span>
              <h3 className="mt-1.5 font-serif text-xl text-[var(--ink)]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {lightboxItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl overflow-hidden rounded border border-[var(--line-strong)] bg-[var(--surface-deep)] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[var(--warm)] hover:text-[var(--warm)]"
              >
                <X size={18} />
              </button>

              <div className="relative h-[45svh] min-h-[240px] w-full sm:h-[64vh] sm:min-h-[280px]">
                <Photo
                  src={lightboxItem.image.src}
                  alt={lightboxItem.image.alt}
                  sizes="90vw"
                  className="h-full w-full"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[var(--line)] p-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--warm)] uppercase">
                    {lightboxItem.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-[var(--ink)]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">{lightboxItem.caption}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="grid h-10 w-10 place-items-center rounded border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--warm)] hover:text-[var(--warm)]"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="grid h-10 w-10 place-items-center rounded border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--warm)] hover:text-[var(--warm)]"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
