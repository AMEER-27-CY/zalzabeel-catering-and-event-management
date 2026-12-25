'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';
import BrandMark from './BrandMark';
import { siteConfig } from '@/lib/site-config';

const primaryNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/menus', label: 'Catering Menus' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

const extraMobileLinks = [
  { href: '/event-management', label: 'Event Management' },
  { href: '/packages', label: 'Packages' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--page)]/95 backdrop-blur-md">
      <div className="wrap flex min-h-[78px] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={`${siteConfig.businessName} home`}
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {primaryNavLinks.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--warm)]'
                    : 'text-[var(--ink-soft)]/80 hover:text-[var(--warm)]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>
          <Link
            href="/contact#enquiry-form"
            className="btn-primary hidden !min-h-[40px] !px-4 !text-xs sm:inline-flex"
          >
            Plan Your Event <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-10 w-10 place-items-center rounded border border-[var(--line-strong)] text-[var(--ink)] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          className="border-t border-[var(--line)] bg-[var(--surface-deep)] px-5 pb-6 pt-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-[var(--line)]">
            {[...primaryNavLinks, ...extraMobileLinks].map((link) => {
              const isActive =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 text-sm font-medium ${
                    isActive ? 'text-[var(--warm)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-4 sm:hidden">
            <span className="text-xs font-medium text-[var(--muted)]">Theme</span>
            <ThemeSwitcher />
          </div>
          <Link
            href="/contact#enquiry-form"
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-5 w-full"
          >
            Plan Your Event <ArrowUpRight size={15} />
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
