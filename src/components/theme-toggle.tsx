import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

type ColorScheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';
const MEDIA_QUERY = '(prefers-color-scheme: dark)';

function readStoredScheme(): ColorScheme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function getSystemScheme(): ColorScheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light';
}

function syncMetaColorScheme(scheme: ColorScheme | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme ?? 'light dark');
  }
}

export function ThemeToggle() {
  const [storedScheme, setStoredScheme] = useState<ColorScheme | null>(
    readStoredScheme,
  );
  const [systemScheme, setSystemScheme] = useState<ColorScheme>(getSystemScheme);

  useEffect(() => {
    const media = window.matchMedia(MEDIA_QUERY);
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) {
        return;
      }
      const next =
        event.newValue === 'light' || event.newValue === 'dark'
          ? event.newValue
          : null;
      setStoredScheme(next);
      syncMetaColorScheme(next);
    };

    media.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const effectiveScheme: ColorScheme = storedScheme ?? systemScheme;
  const isDark = effectiveScheme === 'dark';

  function handleToggle() {
    const targetScheme: ColorScheme = isDark ? 'light' : 'dark';
    const nextStored: ColorScheme | null =
      targetScheme === systemScheme ? null : targetScheme;

    try {
      if (nextStored === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextStored);
      }
    } catch {
      // Continue applying the theme in-memory if storage is blocked.
    }

    setStoredScheme(nextStored);
    syncMetaColorScheme(nextStored);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-input-border bg-calc-surface px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-addon-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slider-orange-focus"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
