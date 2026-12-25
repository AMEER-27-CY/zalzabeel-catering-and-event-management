'use client';

import { useSyncExternalStore } from 'react';
import { Palette } from 'lucide-react';

const themes = [
  {
    id: 'midnight',
    name: 'Midnight Orchid',
    colours: ['#17121D', '#B99AC4', '#C98B68'],
  },
  {
    id: 'berry',
    name: 'Berry Afterglow',
    colours: ['#241923', '#D48AA4', '#F0B18D'],
  },
  {
    id: 'cocoa',
    name: 'Cocoa & Champagne',
    colours: ['#241C17', '#C59A76', '#E6BF91'],
  },
] as const;

type ThemeId = (typeof themes)[number]['id'];

const STORAGE_KEY = 'catering-atelier-theme';
const listeners = new Set<() => void>();

function normalizeTheme(raw: string | null): ThemeId {
  if (raw === 'berry' || raw === 'rose') return 'berry';
  if (raw === 'cocoa' || raw === 'champagne') return 'cocoa';
  return 'midnight';
}

function getThemeSnapshot(): ThemeId {
  if (typeof window === 'undefined') return 'midnight';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  const attr = window.document.documentElement.getAttribute('data-theme');
  return normalizeTheme(stored || attr);
}

function getServerSnapshot(): ThemeId {
  return 'midnight';
}

function subscribeTheme(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function applyTheme(themeId: ThemeId) {
  window.document.documentElement.setAttribute('data-theme', themeId);
  window.localStorage.setItem(STORAGE_KEY, themeId);
  listeners.forEach((listener) => listener());
}

export default function ThemeSwitcher() {
  const activeTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  return (
    <div
      className="flex items-center gap-2.5"
      role="group"
      aria-label="Choose website colour theme"
    >
      <span className="hidden xl:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
        <Palette size={13} aria-hidden="true" />
        Theme
      </span>
      <div className="flex items-center gap-1.5">
        {themes.map((theme) => {
          const isActive = activeTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => applyTheme(theme.id)}
              aria-label={`Switch to ${theme.name} theme`}
              aria-pressed={isActive}
              title={theme.name}
              className={`flex items-center gap-0.5 rounded-full border p-1 transition-colors ${
                isActive
                  ? 'border-[var(--warm)] bg-[var(--surface)]'
                  : 'border-[var(--line)] bg-transparent hover:border-[var(--accent)]'
              }`}
            >
              {theme.colours.map((hex) => (
                <span
                  key={hex}
                  className="block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
