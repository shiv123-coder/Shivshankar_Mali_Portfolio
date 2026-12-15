'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';
import { EASE_UNSLOP } from './MotionPrimitives';

const navLinks = [
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Education', href: '/#education', sectionId: 'education' },
  { name: 'Skills', href: '/#skills', sectionId: 'skills' },
  { name: 'Projects', href: '/#projects', sectionId: 'projects' },
  { name: 'Experience', href: '/#experience', sectionId: 'experience' },
  { name: 'Milestones', href: '/#showcase', sectionId: 'showcase' },
  { name: 'Certifications', href: '/#certifications', sectionId: 'certifications' },
  { name: 'Writing', href: '/blog', sectionId: 'writing' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const currentSection = pathname.startsWith('/blog') ? 'writing' : activeSection;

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

  useEffect(() => {
    if (pathname.startsWith('/blog')) {
      return;
    }

    const sectionIds = navLinks
      .map((l) => l.sectionId)
      .filter((id) => id !== 'writing');

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const triggerCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-colors duration-150',
        isScrolled
          ? 'bg-background/90 backdrop-blur-md border-b border-border shadow-[0_1px_0_0_var(--border)]'
          : 'bg-background/75 backdrop-blur-sm border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground hover:opacity-85 transition-opacity duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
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
          {navLinks.map((link) => {
            const isActive = currentSection === link.sectionId;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'relative py-1.5 text-[13px] font-normal whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
                  isActive ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.24, ease: EASE_UNSLOP }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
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

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_UNSLOP }}
            className="md:hidden overflow-hidden border-b border-border bg-background/95 backdrop-blur-md"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'py-2 text-sm transition-colors duration-150',
                    currentSection === link.sectionId
                      ? 'text-primary-ink font-medium'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-border">
                <Link
                  href="/#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex h-9 w-full items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium"
                >
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
