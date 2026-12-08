'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowUp, Copy, Check, FileText, Terminal, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';
import { toast } from 'sonner';

const navItems = [
  { name: 'About', href: '/#about' },
  { name: 'Education', href: '/#education' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Milestones', href: '/#showcase' },
  { name: 'Certifications', href: '/#certifications' },
  { name: 'Activity', href: '/#activity' },
  { name: 'Writing', href: '/blog' },
  { name: 'Contact', href: '/#contact' },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('shivashankrmali7@gmail.com');
    setCopied(true);
    toast.success('Email copied to clipboard', {
      description: 'shivashankrmali7@gmail.com',
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-border bg-background text-foreground py-12">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="p-6 rounded-2xl border border-border bg-surface flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-positive mb-1.5">
              <span className="w-2 h-2 rounded-full bg-positive" />
              <span>Available for internships and full-time roles</span>
            </div>
            <h4 className="text-lg font-semibold text-foreground tracking-tight">
              Pune, Maharashtra · Remote and relocation ready
            </h4>
            <p className="text-sm text-muted-foreground mt-0.5">
              Typical email reply within 24 hours.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-9 items-center gap-2 px-3.5 rounded-lg border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-positive" strokeWidth={1.5} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenCommandPalette}
              className="inline-flex h-9 items-center gap-2 px-3.5 rounded-lg border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150 cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <span>Quick search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-background border border-border text-[10px] font-mono text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            <a
              href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 px-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium transition-colors duration-150"
            >
              <FileText className="w-4 h-4" strokeWidth={1.5} />
              <span>Resume</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface hover:bg-surface-raised text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="pb-8 border-b border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-foreground font-medium text-sm shrink-0"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded bg-foreground text-background text-[10px] font-semibold"
              >
                SM
              </span>
              <span>Shivshankar Mali</span>
            </Link>

            <nav
              aria-label="Footer navigation"
              className="flex items-center gap-x-5 gap-y-2 flex-wrap text-xs text-muted-foreground"
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-foreground transition-colors duration-150"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://github.com/shiv123-coder"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-card hover:bg-surface-raised text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/shivshankar-mali-b46198314/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-card hover:bg-surface-raised text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              <FaLinkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://leetcode.com/u/shivshankar_Mali/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-card hover:bg-surface-raised text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              <SiLeetcode className="w-3.5 h-3.5" />
              <span>LeetCode</span>
            </a>
            <a
              href="https://www.codechef.com/users/shiv_core"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-card hover:bg-surface-raised text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              <SiCodechef className="w-3.5 h-3.5" />
              <span>CodeChef</span>
            </a>
            <a
              href="mailto:shivashankrmali7@gmail.com"
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-card hover:bg-surface-raised text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Shivshankar D. Mali</p>
          <p>Built with Next.js, React, and TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
