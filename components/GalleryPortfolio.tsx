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
              className={`relative rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-[var(--warm)] text-[var(--on-warm)]'
                  : 'border-[var(--line-strong)] bg-[var(--surface-card)] text-[var(--muted)] hover:border-[var(--warm)] hover:text-[var(--ink)]'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-full bg-[var(--warm)]"
                />
              ) : null}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="editorial-card group overflow-hidden rounded"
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
                <span className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/60 text-white opacity-80 backdrop-blur-sm transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100">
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
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightboxItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: [0.19, 1, 0.22, 1] }}
              className="relative w-full max-w-4xl overflow-hidden rounded border border-[var(--line-strong)] bg-[var(--surface-deep)] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-[var(--warm)] hover:text-[var(--warm)]"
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
                    className="grid h-10 w-10 place-items-center rounded border border-[var(--line-strong)] text-[var(--ink)] transition-colors hover:border-[var(--warm)] hover:text-[var(--warm)]"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="grid h-10 w-10 place-items-center rounded border border-[var(--line-strong)] text-[var(--ink)] transition-colors hover:border-[var(--warm)] hover:text-[var(--warm)]"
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
