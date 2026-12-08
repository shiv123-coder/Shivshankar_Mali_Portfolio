'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { name: 'About', href: '/#about' },
  { name: 'Education', href: '/#education' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Milestones', href: '/#showcase' },
  { name: 'Certifications', href: '/#certifications' },
  { name: 'Writing', href: '/blog' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    let lastScrolled = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 12;
          if (scrolled !== lastScrolled) {
            lastScrolled = scrolled;
            setIsScrolled(scrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-colors duration-150',
        isScrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border'
          : 'bg-background/70 backdrop-blur-sm border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground hover:opacity-80 transition-opacity duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-foreground text-background text-[11px] font-semibold tracking-tight"
          >
            SM
          </span>
          <span className="text-[15px] font-medium tracking-[-0.01em]">Shivshankar Mali</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[13px] font-normal text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={triggerCommandPalette}
            className="inline-flex h-8 items-center gap-2 px-3 rounded-lg bg-surface border border-border hover:border-border-strong text-xs text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            title="Quick search (⌘K)"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Search</span>
            <kbd className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-background border border-border text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <Link
            href="/#contact"
            className="inline-flex h-8 items-center px-3.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Contact
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={triggerCommandPalette}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-surface border border-border text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
            aria-label="Open search"
          >
            <Search className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground cursor-pointer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
