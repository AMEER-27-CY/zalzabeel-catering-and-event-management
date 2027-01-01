'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { menuCatalogue } from '@/lib/data';

export default function MenuExplorer() {
  const [selectedCategory, setSelectedCategory] = useState(menuCatalogue[0].category);

  const activeMenu =
    menuCatalogue.find((item) => item.category === selectedCategory) || menuCatalogue[0];

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3" role="tablist" aria-label="Cuisine categories">
        {menuCatalogue.map((item) => {
          const isSelected = item.category === selectedCategory;
          return (
            <button
              key={item.category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(item.category)}
              className={`relative rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors ${
                isSelected
                  ? 'border-[var(--warm)] text-[var(--on-warm)]'
                  : 'border-[var(--line-strong)] bg-[var(--surface-card)] text-[var(--muted)] hover:border-[var(--warm)] hover:text-[var(--ink)]'
              }`}
            >
              {isSelected ? (
                <motion.span
                  layoutId="menu-category-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-full bg-[var(--warm)]"
                />
              ) : null}
              <span className="relative z-10">{item.category}</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded border border-[var(--line-strong)] bg-[var(--surface-card)] p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMenu.category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-6 md:flex-row md:items-end">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[var(--warm)] uppercase">
                  Sample Menu Direction
                </span>
                <h3 className="mt-2 font-serif text-3xl text-[var(--ink)]">{activeMenu.category}</h3>
                <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
                  {activeMenu.description}
                </p>
              </div>
              <Link
                href={`/contact?category=${encodeURIComponent(activeMenu.category)}#enquiry-form`}
                className="btn-primary shrink-0 !min-h-[42px] !px-5 !text-xs"
              >
                Customise This Menu <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {activeMenu.sections.map((section) => (
                <div key={section.title}>
                  <h4 className="font-serif text-xl text-[var(--warm)]">{section.title}</h4>
                  <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {section.items.map((dish) => (
                      <li
                        key={dish}
                        className="py-3 text-sm text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
                      >
                        {dish}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
