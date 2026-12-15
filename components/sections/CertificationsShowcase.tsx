'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ZoomIn, ShieldCheck, ExternalLink, BadgeCheck } from 'lucide-react';
import {
  AnimatedModal,
  AnimatedTabBar,
  EASE_UNSLOP,
  Reveal,
  type TabOption,
} from '@/components/shared/MotionPrimitives';

export type CertCategory = 'all' | 'internships' | 'competitions' | 'ai_cloud' | 'coding';

export interface CertificateItem {
  id: string;
  label: string;
  title: string;
  issuer: string;
  category: CertCategory;
  date: string;
  image: string;
  verifyUrl?: string;
  credentialId?: string;
  verificationBadge: string;
  description: string;
}

const publicRegistryBadges = [
  {
    title: 'TCS iON NQT-IT',
    detail: '68.82% IT Foundation · 62.64% Java · Reg: 22071695202',
    href: '',
  },
  {
    title: 'Pluto Academy MERN',
    detail: 'Nov 2026 · Ref: PA-OL-MS-2026-0237',
    href: 'https://plutoacademy.in/verify-certificates/',
  },
  {
    title: 'IBM Credly Badge',
    detail: 'Enterprise Grade AI · ID: 84f6ec69',
    href: 'https://www.credly.com/badges/84f6ec69-943c-4020-b78f-0471c8d20ea8',
  },
  {
    title: 'Hack2skill AI Day',
    detail: 'Google Cloud · 2025H2S06AID-I03051',
    href: 'https://certificate.hack2skill.com/verify/2025H2S06AID-I03051',
  },
];

export const certificatesList: CertificateItem[] = [
  {
    id: 'ibm-enterprise-ai',
    label: 'IBM Enterprise Grade AI',
    title: 'Enterprise Grade AI & Scalable Systems',
    issuer: 'IBM SkillsBuild / Credly',
    category: 'ai_cloud',
    date: '2025',
    image: '/certificates/ibm-enterprise-ai.jpg',
    verifyUrl: 'https://www.credly.com/badges/84f6ec69-943c-4020-b78f-0471c8d20ea8',
    credentialId: 'Credly · 84f6ec69',
    verificationBadge: 'Credly verified',
    description:
      'Publicly verifiable Credly certification covering production machine learning workflows, inference pipelines, and enterprise AI governance.',
  },
  {
    id: 'google-cloud-ai',
    label: 'Google Cloud Agentic AI',
    title: 'Google Cloud Agentic AI Day',
    issuer: 'Google Cloud · Hack2skill',
    category: 'ai_cloud',
    date: 'Sep 2025',
    image: '/certificates/google-cloud-agentic-ai.png',
    verifyUrl: 'https://certificate.hack2skill.com/verify/2025H2S06AID-I03051',
    credentialId: '2025H2S06AID-I03051',
    verificationBadge: 'Hack2skill verified',
    description:
      "Publicly verifiable credential from Google Cloud's Agentic AI Day covering multi-agent orchestration and production Vertex/Gemini toolchains.",
  },
  {
    id: 'tcs-codevita',
    label: 'TCS CodeVita (Rank 2143)',
    title: 'TCS CodeVita Season 13 Certificate of Merit',
    issuer: 'Tata Consultancy Services',
    category: 'competitions',
    date: 'Season 13',
    image: '/certificates/tcs-codevita-rank-2143.png',
    credentialId: 'Global Rank 2143',
    verificationBadge: 'Global competition',
    description:
      'Certificate of Merit for placing 2143 globally in Season 13 of TCS CodeVita out of 100,000+ collegiate programmers.',
  },
  {
    id: 'adobe-hackathon',
    label: 'Adobe India Hackathon',
    title: 'Adobe India Hackathon',
    issuer: 'Adobe Inc. · Unstop',
    category: 'competitions',
    date: '2026',
    image: '/certificates/adobe-hackathon-2026.png',
    verifyUrl: 'https://unstop.com/certificate-preview/e7eb5837-0104-4715-901d-497dc978e871',
    credentialId: 'Unstop · e7eb5837',
    verificationBadge: 'Unstop verified',
    description:
      'Publicly verifiable Unstop credential for full-stack problem solving and product engineering at the Adobe India Hackathon.',
  },
  {
    id: 'hero-campus-challenge',
    label: 'Hero Campus Challenge S10',
    title: 'Hero Campus Challenge Season 10',
    issuer: 'Hero MotoCorp · Unstop',
    category: 'competitions',
    date: 'Season 10',
    image: '/certificates/hero-campus-challenge-s10.png',
    verifyUrl: 'https://unstop.com/certificate-preview/cc77dd8e-54bf-4c7b-8961-4aaef4db79db',
    credentialId: 'Unstop · cc77dd8e',
    verificationBadge: 'Unstop verified',
    description:
      'Publicly verifiable Unstop credential for qualifying in the National Online Assessment of Hero Campus Challenge Season 10.',
  },
  {
    id: 'vyoma-prototype',
    label: 'VYOMA National Prototype',
    title: 'National Level Prototype Competition 2026',
    issuer: 'IEEE Student Chapter · AISSMS IOIT',
    category: 'competitions',
    date: 'Mar 2026',
    image: '/certificates/vyoma-national-prototype.png',
    credentialId: '1st Runner Up',
    verificationBadge: 'National prototype',
    description:
      'Awarded 1st Runner Up (₹2,500 prize) for Mukti Portal, a verifiable digital trust platform for informal sector workers.',
  },
  {
    id: 'oasis-star-performer',
    label: 'Oasis Infobyte (Star Performer)',
    title: 'Star Performer Award — Java Development',
    issuer: 'AICTE Oasis Infobyte (OIB-SIP)',
    category: 'internships',
    date: 'Feb – Mar 2026',
    image: '/certificates/oasis-infobyte-star-performer.png',
    credentialId: 'ID: OIB/F1/IP145',
    verificationBadge: 'Star performer',
    description:
      'Recognized as Star Performer for delivering an AES-256-CBC console ATM and MySQL 8 JDBC Digital Library under OIB-SIP.',
  },
  {
    id: 'oasis-completion',
    label: 'Oasis Infobyte (Internship)',
    title: 'Java Development Internship Completion',
    issuer: 'AICTE Oasis Infobyte (OIB-SIP)',
    category: 'internships',
    date: 'Feb – Mar 2026',
    image: '/certificates/oasis-infobyte-completion.png',
    credentialId: 'ID: OIB/F1/IP145',
    verificationBadge: 'Internship',
    description:
      'Official completion credential for Java 17 and MySQL 8 PreparedStatement application modules under AICTE OIB-SIP.',
  },
  {
    id: 'talent-battle',
    label: 'Talent Battle (Java & DSA)',
    title: 'Java & Data Structures Internship Program',
    issuer: 'Talent Battle Pvt. Ltd.',
    category: 'internships',
    date: 'Jul 2025',
    image: '/certificates/talent-battle-java-dsa.png',
    credentialId: 'ID: TBJS138',
    verificationBadge: 'Internship',
    description:
      'Completion certificate for offline Java & DSA internship implementing 20+ tree, graph, and dynamic programming exercises.',
  },
  {
    id: 'academic-topper',
    label: 'Academic 2nd Topper (BSIOTR)',
    title: 'College 2nd Topper Certificate of Appreciation',
    issuer: "JSPM's BSIOTR, Pune",
    category: 'competitions',
    date: '2023 – 2024',
    image: '/certificates/bsiotr-academic-topper-cert.jpg',
    credentialId: 'Rank #2 · FY Engg',
    verificationBadge: 'Institute honor',
    description:
      "Official Certificate of Appreciation from JSPM's BSIOTR for ranking 2nd College Topper in First Year Engineering (Div E).",
  },
  {
    id: 'tata-data-visualisation',
    label: 'Tata Data Visualisation',
    title: 'Tata Data Visualisation Simulation',
    issuer: 'Tata Group · Forage',
    category: 'ai_cloud',
    date: '2025',
    image: '/certificates/tata-data-visualisation.png',
    credentialId: 'ID: Xxjc7SphAR8CQYpjd',
    verificationBadge: 'Data analytics',
    description:
      'Practical simulation framing executive business metrics and interactive decision dashboards for retail leadership.',
  },
  {
    id: 'aws-forage',
    label: 'AWS Solutions Architecture',
    title: 'AWS Solutions Architecture Virtual Simulation',
    issuer: 'AWS · Forage',
    category: 'ai_cloud',
    date: '2025',
    image: '/certificates/aws-solutions-architecture.png',
    verificationBadge: 'Cloud architecture',
    description:
      'Applied simulation designing fault-tolerant, scalable cloud topologies on Amazon Web Services.',
  },
  {
    id: 'leetcode-100-days',
    label: 'LeetCode 100 Days Badge',
    title: 'LeetCode 100 Days Problem Solving Challenge',
    issuer: 'LeetCode',
    category: 'coding',
    date: '2025 – 2026',
    image: '/certificates/leetcode-100-days-challenge.png',
    verifyUrl: 'https://leetcode.com/u/shivshankar_Mali/',
    credentialId: '@shivshankar_Mali',
    verificationBadge: '100-day streak',
    description:
      'Credential certifying 100 consecutive days of algorithmic problem solving toward 302+ total solved problems.',
  },
  {
    id: 'leetcode-50-days-2026',
    label: 'LeetCode 50 Days (2026)',
    title: 'LeetCode 50 Days Challenge 2026',
    issuer: 'LeetCode',
    category: 'coding',
    date: '2026',
    image: '/certificates/leetcode-50-days-2026.png',
    verifyUrl: 'https://leetcode.com/u/shivshankar_Mali/',
    credentialId: '2026 Season',
    verificationBadge: '50-day streak',
    description:
      'Consecutive 50-day algorithmic consistency award earned during 2026 daily practice.',
  },
  {
    id: 'geeksforgeeks-sql',
    label: 'GeeksforGeeks SQL',
    title: 'Database & SQL Query Fundamentals',
    issuer: 'GeeksforGeeks',
    category: 'coding',
    date: '2025',
    image: '/certificates/geeksforgeeks-sql.png',
    verificationBadge: 'SQL certification',
    description:
      'Hands-on SQL certification covering joins, aggregations, subqueries, and relational schema normalization.',
  },
  {
    id: 'simplilearn-frontend',
    label: 'Simplilearn Front-End',
    title: 'Introduction to Front-End Development',
    issuer: 'Simplilearn',
    category: 'coding',
    date: '2025',
    image: '/certificates/simplilearn-frontend.png',
    verificationBadge: 'Web engineering',
    description:
      'Foundational certification in responsive UI markup, DOM manipulation, and browser layout principles.',
  },
  {
    id: 'matpo-aptitude',
    label: 'MaTPO Aptitude Idol 2025',
    title: 'National Level Aptitude Idol Competition',
    issuer: 'Maharashtra TPO Association',
    category: 'competitions',
    date: '2025',
    image: '/certificates/matpo-aptitude-idol.png',
    verificationBadge: 'National assessment',
    description:
      'National-level certification awarded for logical, quantitative, and analytical aptitude performance.',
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
];

const categoryTabs: TabOption<CertCategory>[] = [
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

  return (
    <section
      id="certifications"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-8">
          <p className="text-sm font-medium text-primary-ink mb-2">Certifications</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Verified credentials
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Internships, competition merits, and technical certifications with public registry links
            and inspectable originals.
          </p>
        </Reveal>

        {/* Public verification registries & proctored scorecard bar */}
        <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {publicRegistryBadges.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-xl bg-card border border-border flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <BadgeCheck className="w-3.5 h-3.5 text-primary-ink shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{item.title}</span>
                </div>
                <p className="text-xs font-mono text-muted-foreground mt-1 leading-snug">
                  {item.detail}
                </p>
              </div>
              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${item.title}`}
                  className="p-1.5 rounded-lg bg-surface hover:bg-surface-raised border border-border text-primary-ink shrink-0 transition-colors duration-150"
                >
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              )}
            </div>
          ))}
        </Reveal>

        <div className="mb-10 pb-4 border-b border-border flex items-center justify-between flex-wrap gap-4">
          <AnimatedTabBar
            tabs={categoryTabs}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="certs-filter-tab"
          />
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {filteredCerts.length} documents
          </span>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCerts.map((cert) => (
            <motion.button
              layout
              key={cert.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_UNSLOP }}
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

                {/* Warm matte container with object-contain so portrait & landscape certificates never clip */}
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-surface-raised/70 border border-border p-2.5">
                  <div className="relative w-full h-full">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/90 border border-border text-[11px] font-medium text-foreground opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150 shadow-sm">
                    <ZoomIn className="w-3 h-3 text-primary-ink" strokeWidth={1.5} />
                    <span>Inspect</span>
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="truncate">{cert.issuer}</span>
                <span className="inline-flex items-center gap-1 text-primary-ink font-medium shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{cert.credentialId ? cert.credentialId : 'Verified'}</span>
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatedModal
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title ?? ''}
        subtitle={
          selectedCert
            ? `${selectedCert.issuer} · ${selectedCert.date}${
                selectedCert.credentialId ? ` · ${selectedCert.credentialId}` : ''
              }`
            : undefined
        }
        badge={
          selectedCert ? (
            <span className="text-xs font-medium text-primary-ink">
              {selectedCert.verificationBadge}
            </span>
          ) : undefined
        }
        maxWidthClass="max-w-4xl"
        footer={
          selectedCert && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {selectedCert.description}
              </p>

              <div className="flex items-center gap-2.5 shrink-0">
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 px-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-xs transition-colors duration-150"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                )}
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 px-4 rounded-full bg-card hover:bg-surface-raised text-foreground border border-border font-medium text-xs transition-colors duration-150"
                >
                  <span>Full image</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          )
        }
      >
        {selectedCert && (
          <div className="bg-surface p-4 sm:p-6 flex items-center justify-center">
            <div className="relative w-full h-[52vh]">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </AnimatedModal>
    </section>
  );
}
