'use client';

import { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  FileText,
  Clock,
  Copy,
  Check,
  ChevronDown,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/shared/MotionPrimitives';

const inquiryOptions = [
  { value: 'Paid Internship', label: 'Paid internship (Summer or 6-month)' },
  { value: 'Full-Time Role', label: 'Full-time SWE / AI engineer role' },
  { value: 'Part-Time Role', label: 'Part-time software engineering' },
  { value: 'Freelance Project', label: 'Freelance or client project' },
  { value: 'Collaboration', label: 'Technical collaboration' },
  { value: 'General Inquiry', label: 'General inquiry' },
];

const preferredLocations = ['Remote', 'Pune', 'Bengaluru', 'Hyderabad', 'Mumbai', 'Delhi-NCR'];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(inquiryOptions[0].value);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shivashankrmali7@gmail.com');
      setCopiedEmail(true);
      toast.success('Email copied to clipboard', {
        description: 'shivashankrmali7@gmail.com',
      });
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;

    try {
      const formData = new FormData(form);
      const name = formData.get('name') as string;
      const email = formData.get('email') as string;
      const inquiryType = (formData.get('inquiry_type') as string) || selectedInquiry;
      const message = formData.get('message') as string;

      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
      if (!accessKey) {
        toast.error('Form key is missing', {
          description: 'Please email directly at shivashankrmali7@gmail.com.',
        });
        setIsSubmitting(false);
        return;
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${inquiryType} from ${name}`,
          name,
          email,
          inquiry_type: inquiryType,
          message: `Inquiry Type: ${inquiryType}\n\nMessage:\n${message}`,
        }),
      });

      const result = await res.json();

      if (result.success) {
        setIsSuccess(true);
        toast.success('Message sent', {
          description: 'Thanks for reaching out. I typically reply within 24 hours.',
        });
        form.reset();
        setSelectedInquiry(inquiryOptions[0].value);
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please email shivashankrmali7@gmail.com directly.';
      toast.error('Unable to send message', {
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-primary-ink mb-2">Contact</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Get in touch
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Open to paid internships and software engineering roles (remote or in Pune, Bengaluru,
            Hyderabad, Mumbai, and Delhi-NCR).
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal delay={0.04} className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card space-y-6">
              <div className="p-4 rounded-xl bg-surface border border-border">
                <div className="flex items-center gap-2 text-xs font-medium text-positive mb-1">
                  <span className="w-2 h-2 rounded-full bg-positive shrink-0" />
                  <span>Available now</span>
                </div>
                <p className="text-sm font-medium text-foreground">
                  Internships, full-time roles, and client engineering
                </p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                  <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Response within 24 hours</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface border border-border">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-card border border-border text-muted-foreground shrink-0">
                    <Mail className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground mb-0.5">Email</div>
                    <a
                      href="mailto:shivashankrmali7@gmail.com"
                      className="text-sm font-medium text-foreground hover:text-primary-ink transition-colors duration-150 break-all"
                    >
                      shivashankrmali7@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-card border border-border text-muted-foreground hover:text-foreground transition-colors duration-150 shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-positive" strokeWidth={1.5} />
                  ) : (
                    <Copy className="w-4 h-4" strokeWidth={1.5} />
                  )}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-surface border border-border space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-card border border-border text-muted-foreground shrink-0">
                    <MapPin className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Location</div>
                    <p className="text-sm font-medium text-foreground">Pune, Maharashtra, India</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Open to relocation and remote teams
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex flex-wrap gap-1.5">
                  {preferredLocations.map((loc) => (
                    <span
                      key={loc}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-card text-foreground border border-border"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-muted-foreground mb-3">
                  Profiles and resume
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/shivshankar-mali-b46198314/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
                  >
                    <FaLinkedin className="w-4 h-4 text-muted-foreground" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://github.com/shiv123-coder"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
                  >
                    <FaGithub className="w-4 h-4 text-muted-foreground" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://leetcode.com/u/shivshankar_Mali/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
                  >
                    <SiLeetcode className="w-4 h-4 text-muted-foreground" />
                    <span>LeetCode</span>
                  </a>

                  <a
                    href="https://www.codechef.com/users/shiv_core"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
                  >
                    <SiCodechef className="w-4 h-4 text-muted-foreground" />
                    <span>CodeChef</span>
                  </a>

                  <a
                    href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 flex items-center justify-center gap-2 h-10 rounded-full border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
                  >
                    <FileText className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Download resume (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-border bg-card">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-foreground tracking-tight">
                Send a message
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Messages are routed directly to my primary inbox.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="inquiry_type" className="text-xs font-medium text-foreground block">
                  Topic
                </label>
                <div className="relative">
                  <select
                    id="inquiry_type"
                    name="inquiry_type"
                    value={selectedInquiry}
                    onChange={(e) => setSelectedInquiry(e.target.value)}
                    disabled={isSubmitting || isSuccess}
                    className="w-full h-11 bg-surface border border-input rounded-xl px-4 pr-10 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-150 appearance-none cursor-pointer disabled:opacity-50"
                  >
                    {inquiryOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none w-4 h-4 text-muted-foreground absolute right-3.5 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-medium text-foreground block">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    disabled={isSubmitting || isSuccess}
                    className="w-full h-11 bg-surface border border-input rounded-xl px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-150 disabled:opacity-50"
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-foreground block">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    disabled={isSubmitting || isSuccess}
                    className="w-full h-11 bg-surface border border-input rounded-xl px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-150 disabled:opacity-50"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-medium text-foreground block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={isSubmitting || isSuccess}
                  className="w-full bg-surface border border-input rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-150 resize-none disabled:opacity-50"
                  placeholder="Share role details, timeline, or project scope"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={cn(
                  'w-full h-11 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer active:scale-[0.99]',
                  isSuccess
                    ? 'bg-positive text-white'
                    : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                )}
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : isSuccess ? (
                  <>
                    <span>Message sent</span>
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
