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
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shivashankrmali7@gmail.com');
      setCopied(true);
      toast.success('Email copied to clipboard', {
        description: 'shivashankrmali7@gmail.com',
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  const handleOpenCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-border bg-background text-foreground py-10">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-border">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-foreground font-medium text-sm shrink-0"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-foreground text-background text-[11px] font-semibold"
              >
                SM
              </span>
              <span>Shivshankar D. Mali</span>
            </Link>

            <nav
              aria-label="Footer navigation"
              className="flex items-center gap-x-4 gap-y-2 flex-wrap text-xs text-muted-foreground"
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-foreground transition-colors duration-150 whitespace-nowrap"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-positive" strokeWidth={1.5} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenCommandPalette}
              className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
              <span>⌘K</span>
            </button>

            <a
              href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 px-3.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium transition-colors duration-150"
            >
              <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Resume</span>
              <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface hover:bg-surface-raised text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Shivshankar D. Mali · Pune, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}
