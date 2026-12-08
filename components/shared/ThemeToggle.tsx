'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-raised transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label="Toggle color theme"
      title="Toggle light or dark mode"
    >
      <Sun
        className="h-4 w-4 rotate-0 scale-100 transition-[transform,opacity] duration-150 dark:-rotate-90 dark:scale-0"
        strokeWidth={1.5}
      />
      <Moon
        className="absolute h-4 w-4 rotate-90 scale-0 transition-[transform,opacity] duration-150 dark:rotate-0 dark:scale-100"
        strokeWidth={1.5}
      />
    </button>
  );
}
