'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ZoomIn, X, ShieldCheck, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export type CertCategory = 'all' | 'internships' | 'competitions' | 'ai_cloud' | 'coding';

export interface CertificateItem {
  id: string;
  label: string;
  title: string;
  issuer: string;
  category: CertCategory;
  date: string;
  image: string;
  pdfUrl?: string;
  verificationBadge: string;
  description: string;
}

export const certificatesList: CertificateItem[] = [
  {
    id: 'tcs-codevita',
    label: 'TCS CodeVita (Rank 2143)',
    title: 'TCS CodeVita Season 13 Certificate of Merit',
    issuer: 'Tata Consultancy Services',
    category: 'competitions',
    date: 'Season 13',
    image: '/certificates/tcs-codevita-rank-2143.png',
    pdfUrl: 'https://drive.google.com/file/d/1rH2a06f-mDsVEqGgX6KnBwNgQuLwVV1B/view?usp=sharing',
    verificationBadge: 'Global competition',
    description:
      'Certificate of Merit for placing 2143 globally in Season 13 of TCS CodeVita among 100,000+ collegiate programmers.',
  },
  {
    id: 'talent-battle',
    label: 'Talent Battle (Java & DSA)',
    title: 'Java & Data Structures Internship Program',
    issuer: 'Talent Battle Pvt. Ltd.',
    category: 'internships',
    date: 'July 2025',
    image: '/certificates/talent-battle-java-dsa.png',
    pdfUrl: 'https://drive.google.com/file/d/1qzONcMVjVLykMn06f6GnNJDo4S2D311v/view?usp=sharing',
    verificationBadge: 'Internship',
    description:
      'Completion certificate for an in-person internship in Java, data structures, and algorithm optimization.',
  },
  {
    id: 'vyoma-prototype',
    label: 'VYOMA National Prototype',
    title: 'National Level Prototype Competition 2026',
    issuer: 'IEEE Student Chapter & AISSMS IOIT',
    category: 'competitions',
    date: 'March 2026',
    image: '/certificates/vyoma-national-prototype.png',
    pdfUrl: 'https://drive.google.com/file/d/1lhM2ur-aR0Zgo9dAX3g1G5qyL9Rt7902/view?usp=sharing',
    verificationBadge: 'National prototype',
    description:
      'Awarded 1st Runner Up for Mukti Portal, a verifiable digital trust platform for informal sector workers.',
  },
  {
    id: 'academic-topper',
    label: 'Academic 2nd Topper (BSIOTR)',
    title: 'College 2nd Topper Certificate of Appreciation',
    issuer: "JSPM's BSIOTR, Pune",
    category: 'competitions',
    date: 'Annual Honors',
    image: '/certificates/bsiotr-academic-topper-cert.jpg',
    verificationBadge: 'Institute honor',
    description:
      'Certificate of Appreciation for ranking 2nd College Topper with a 9.53 CGPA in Computer Engineering.',
  },
  {
    id: 'google-cloud-ai',
    label: 'Google Cloud Agentic AI',
    title: 'Google Cloud Agentic AI Day 2026',
    issuer: 'Google Cloud Developer Community',
    category: 'ai_cloud',
    date: '2026',
    image: '/certificates/google-cloud-agentic-ai.png',
    verificationBadge: 'AI & Cloud',
    description:
      "Participation credential for Google Cloud's Agentic AI Day covering multi-agent tool orchestration and deployment.",
  },
  {
    id: 'oasis-star-performer',
    label: 'Oasis Infobyte (Star Performer)',
    title: 'Star Performer Award — Java Development',
    issuer: 'Oasis Infobyte',
    category: 'internships',
    date: '2024',
    image: '/certificates/oasis-infobyte-star-performer.png',
    pdfUrl: 'https://drive.google.com/file/d/1uV9Ec-MV_9EkuHjdvtsWhNtTsC1ZLwuj/view?usp=sharing',
    verificationBadge: 'Star performer',
    description:
      'Recognized for clean modular Java backend delivery and database workflows during the internship.',
  },
  {
    id: 'oasis-completion',
    label: 'Oasis Infobyte (Internship)',
    title: 'Java Development Internship Completion',
    issuer: 'Oasis Infobyte',
    category: 'internships',
    date: '2024',
    image: '/certificates/oasis-infobyte-completion.png',
    pdfUrl: 'https://drive.google.com/file/d/1uV9Ec-MV_9EkuHjdvtsWhNtTsC1ZLwuj/view?usp=sharing',
    verificationBadge: 'Internship',
    description:
      'Certified completion of Java development internship across console, desktop, and MySQL-backed modules.',
  },
  {
    id: 'ibm-enterprise-ai',
    label: 'IBM Enterprise Grade AI',
    title: 'Enterprise Grade AI & Scalable Systems',
    issuer: 'IBM Skills Network',
    category: 'ai_cloud',
    date: '2025',
    image: '/certificates/ibm-enterprise-ai.jpg',
    verificationBadge: 'Enterprise AI',
    description:
      'Certification covering production machine learning workflows, inference pipelines, and AI governance.',
  },
  {
    id: 'leetcode-100-days',
    label: 'LeetCode 100 Days Badge',
    title: 'LeetCode 100 Days Problem Solving Challenge',
    issuer: 'LeetCode',
    category: 'coding',
    date: '2025 – 2026',
    image: '/certificates/leetcode-100-days-challenge.png',
    pdfUrl: 'https://leetcode.com/u/shivshankar_Mali/',
    verificationBadge: '100-day badge',
    description:
      'Credential certifying 100 consecutive days of algorithmic problem solving toward 300+ total solved problems.',
  },
  {
    id: 'matpo-aptitude',
    label: 'MaTPO Aptitude Idol 2025',
    title: 'National Level Aptitude Idol Competition',
    issuer: 'Maharashtra TPO Association',
    category: 'competitions',
    date: '2025',
    image: '/certificates/matpo-aptitude-idol.png',
    pdfUrl: 'https://drive.google.com/file/d/1e7Ol6XY2tbdIbbPpOXzWvZqQlFrdBOVI/view?usp=sharing',
    verificationBadge: 'National',
    description:
      'National-level certification awarded for logical, quantitative, and analytical aptitude results.',
  },
  {
    id: 'jspm-pandora',
    label: 'JSPM Pandora Hackathon',
    title: 'Pandora Hackathon 2026 — IT Department',
    issuer: "JSPM's BSIOTR, Pune",
    category: 'competitions',
    date: '2026',
    image: '/certificates/jspm-pandora-hackathon.png',
    verificationBadge: 'Hackathon',
    description:
      'Showcased full-stack application prototypes at the Pandora Hackathon 2026 hosted by the IT Department.',
  },
  {
    id: 'aws-forage',
    label: 'AWS Solutions Architecture',
    title: 'AWS Solutions Architecture Virtual Simulation',
    issuer: 'AWS via Forage',
    category: 'ai_cloud',
    date: '2025',
    image: '/certificates/aws-solutions-architecture.png',
    verificationBadge: 'Cloud architecture',
    description:
      'Applied simulation designing fault-tolerant, scalable cloud topologies on Amazon Web Services.',
  },
  {
    id: 'adobe-hackathon',
    label: 'Adobe University Hackathon',
    title: 'Adobe University Hackathon 2026',
    issuer: 'Adobe Inc.',
    category: 'competitions',
    date: '2026',
    image: '/certificates/adobe-hackathon-2026.png',
    verificationBadge: 'National hackathon',
    description:
      'Participation certificate for full-stack problem solving and product prototyping at the Adobe University Hackathon.',
  },
  {
    id: 'hero-campus-challenge',
    label: 'Hero Campus Challenge S10',
    title: 'Hero Campus Challenge Season 10',
    issuer: 'Hero MotoCorp Limited',
    category: 'competitions',
    date: 'Season 10',
    image: '/certificates/hero-campus-challenge-s10.png',
    verificationBadge: 'Campus challenge',
    description:
      'Participation credential for qualifying in the National Online Assessment of Hero Campus Challenge Season 10.',
  },
];

const categoryTabs: { id: CertCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: certificatesList.length },
  {
    id: 'internships',
    label: 'Internships',
    count: certificatesList.filter((c) => c.category === 'internships').length,
  },
  {
    id: 'competitions',
    label: 'Competitions',
    count: certificatesList.filter((c) => c.category === 'competitions').length,
  },
  {
    id: 'ai_cloud',
    label: 'AI & Cloud',
    count: certificatesList.filter((c) => c.category === 'ai_cloud').length,
  },
  {
    id: 'coding',
    label: 'Coding',
    count: certificatesList.filter((c) => c.category === 'coding').length,
  },
];

export default function CertificationsShowcase() {
  const [activeTab, setActiveTab] = useState<CertCategory>('all');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const filteredCerts =
    activeTab === 'all'
      ? certificatesList
      : certificatesList.filter((c) => c.category === activeTab);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-primary-ink mb-2">Certifications</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Verified credentials
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Internships, competition merits, and technical certifications. Click any card to inspect
            the document.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-10 pb-4 border-b border-border">
          {categoryTabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'inline-flex h-8 items-center gap-2 px-3.5 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer',
                  isSelected
                    ? 'bg-foreground text-background'
                    : 'bg-card text-muted-foreground hover:text-foreground border border-border'
                )}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCerts.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className="group text-left rounded-2xl border border-border bg-card hover:border-border-strong p-5 transition-colors duration-150 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-foreground truncate">{cert.label}</span>
                  <span className="text-xs font-mono text-muted-foreground tabular-nums shrink-0">
                    {cert.date}
                  </span>
                </div>

                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-surface border border-border">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/90 border border-border text-[11px] font-medium text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <ZoomIn className="w-3 h-3" strokeWidth={1.5} />
                    <span>Inspect</span>
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="truncate">{cert.issuer}</span>
                <span className="inline-flex items-center gap-1 text-primary-ink font-medium shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Verified</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 dark:bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
          >
            <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-primary-ink">
                  {selectedCert.verificationBadge}
                </p>
                <h4
                  id="cert-modal-title"
                  className="text-base sm:text-lg font-semibold text-foreground"
                >
                  {selectedCert.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-surface border border-border text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative flex-1 min-h-[320px] sm:min-h-[460px] bg-surface p-4 flex items-center justify-center">
              <div className="relative w-full h-[55vh]">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="p-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {selectedCert.description}
              </p>

              <div className="flex items-center gap-2.5 shrink-0">
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 px-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-xs transition-colors duration-150"
                  >
                    <span>Verify link</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                )}
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 px-4 rounded-full bg-surface hover:bg-surface-raised text-foreground border border-border font-medium text-xs transition-colors duration-150"
                >
                  <span>Full image</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
