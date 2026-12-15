'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Trophy,
  Award,
  ExternalLink,
  Code2,
  Calendar,
  MapPin,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import {
  AnimatedTabBar,
  EASE_UNSLOP,
  Reveal,
  type TabOption,
} from '@/components/shared/MotionPrimitives';

type TabId = 'experience' | 'achievements';

interface ExperienceEntry {
  role: string;
  company: string;
  date: string;
  status: string;
  location: string;
  description: string;
  highlights: string[];
  tech: string[];
  verifyUrl?: string;
  verifyLabel?: string;
  credentialId?: string;
  icon: typeof Briefcase;
}

const experiences: ExperienceEntry[] = [
  {
    role: 'MERN Stack Intern',
    company: 'Pluto Academy',
    date: 'Nov 2026',
    status: 'Verified intern',
    location: 'Remote',
    description:
      'Selected for the MERN Stack engineering cohort, shipping full-stack applications with React, Node.js, Express, and MongoDB Atlas.',
    highlights: [
      'Engineered TaskFlow with JWT + bcrypt salted authentication and indexed MongoDB Atlas queries.',
      'Built TechPulse with route-level RBAC middleware and server-validated inventory checkout flows.',
      'Followed REST contract validation, clean modular controllers, and production Vercel deployments.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'RBAC'],
    verifyUrl: 'https://plutoacademy.in/verify-certificates/',
    verifyLabel: 'Verify registry',
    credentialId: 'Ref: PA-OL-MS-2026-0237',
    icon: Briefcase,
  },
  {
    role: 'Freelance AI & Full-Stack Developer',
    company: 'Independent / Client Projects',
    date: '2024 – Present',
    status: 'Active',
    location: 'Remote',
    description:
      'Designing, building, and deploying full-stack web applications and AI pipelines for commercial clients with a focus on clean data modeling and fast response times.',
    highlights: [
      'Built web applications in Next.js, React 19, TypeScript, and Tailwind CSS.',
      'Implemented REST APIs and backend services using FastAPI, Node.js, PostgreSQL, and Docker.',
      'Owned end-to-end delivery from requirement scoping and UI layout to cloud deployment.',
    ],
    tech: [
      'Next.js',
      'React 19',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'PyTorch',
      'Docker',
      'Tailwind CSS',
    ],
    icon: Code2,
  },
  {
    role: 'Java Development Intern (OIB-SIP)',
    company: 'AICTE Oasis Infobyte',
    date: 'Feb – Mar 2026',
    status: 'Star Performer',
    location: 'Remote, India',
    description:
      'Developed security-focused backend Java utilities and transactional database applications under the AICTE-recognized OIB-SIP program.',
    highlights: [
      'Built a Java 17 console ATM system securing credentials with AES-256-CBC encryption (random IV per record) and file serialization.',
      'Implemented a JDBC PreparedStatement + MySQL 8 Digital Library platform guarding against SQL injection.',
      'Awarded Star Performer recognition for modular architecture and exception-safe delivery.',
    ],
    tech: ['Java 17', 'JDBC', 'MySQL 8', 'AES-256-CBC', 'Git'],
    credentialId: 'ID: OIB/F1/IP145',
    icon: Briefcase,
  },
  {
    role: 'Java & DSA Intern',
    company: 'Talent Battle Pvt. Ltd.',
    date: 'July 2025',
    status: 'Completed',
    location: 'Pune, Maharashtra',
    description:
      'Intensive on-site engineering internship focused on core Java data structures, asymptotic analysis, and reusable object-oriented utilities.',
    highlights: [
      'Implemented and tested 20+ Java DSA exercises covering trees, graphs, heaps, and dynamic programming.',
      'Modularized 5+ reusable OOP components to eliminate duplicated collection and parsing logic.',
      'Strengthened algorithmic problem solving toward TCS CodeVita Season 13.',
    ],
    tech: ['Java', 'Data Structures', 'Algorithms', 'OOP', 'Collections'],
    credentialId: 'ID: TBJS138',
    icon: Briefcase,
  },
];

const achievements = [
  {
    title: 'TCS CodeVita Season 13 — Global Rank 2143',
    category: 'Global contest',
    description:
      'Placed 2143 globally in Season 13 of the TCS CodeVita collegiate programming competition out of 100,000+ registered participants.',
    metric: 'Rank 2143',
    metricLabel: 'Global standing',
    internalHref: '#certifications',
    externalLink: '',
    icon: Trophy,
  },
  {
    title: 'TCS iON NQT-IT Verified Benchmark',
    category: 'Assessment',
    description:
      'Achieved 68.82% in IT Foundation and 62.64% in Java Programming under standardized proctored evaluation (Reg: 22071695202).',
    metric: '68.82% IT',
    metricLabel: '62.64% Java · Reg 22071695202',
    internalHref: '',
    externalLink: '',
    icon: ShieldCheck,
  },
  {
    title: 'BSIOTR 2nd College Topper',
    category: 'Academics',
    description:
      "Ranked 2nd across JSPM's BSIOTR Pune with a 9.53 CGPA in Computer Engineering, including a perfect 10.0 SGPA in First Year.",
    metric: '9.53 CGPA',
    metricLabel: 'Institute rank #2',
    internalHref: '#showcase',
    externalLink: '',
    icon: Award,
  },
  {
    title: '302+ Algorithmic Problems Solved',
    category: 'Competitive coding',
    description:
      'Solved 302+ DSA challenges across LeetCode (@shivshankar_Mali) and CodeChef (@shiv_core), including a 109-day max streak.',
    metric: '302+ solved',
    metricLabel: '109-day streak',
    internalHref: '',
    externalLink: 'https://leetcode.com/u/shivshankar_Mali/',
    icon: SiLeetcode,
  },
  {
    title: 'TenZorX AI Hackathon Finalist — LoanIQ',
    category: 'Hackathon',
    description:
      'Built LoanIQ with Team CodeStorm, combining PAN OCR extraction, MediaPipe biometric liveness checks, and explainable risk scoring.',
    metric: 'Finalist',
    metricLabel: 'AI underwriting',
    internalHref: '#showcase',
    externalLink: '',
    icon: Trophy,
  },
  {
    title: 'VYOMA 2026 National Prototype — 1st Runner Up',
    category: 'Innovation',
    description:
      'Awarded 1st Runner Up (₹2,500 prize) for Mukti Portal, a verifiable digital trust platform for informal sector workers.',
    metric: '1st Runner Up',
    metricLabel: 'IEEE · AISSMS IOIT',
    internalHref: '#certifications',
    externalLink: '',
    icon: Award,
  },
];

const experienceTabs: TabOption<TabId>[] = [
  { id: 'experience', label: 'Work experience', icon: Briefcase, count: experiences.length },
  { id: 'achievements', label: 'Honors', icon: Trophy, count: achievements.length },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<TabId>('experience');

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#achievements') {
        setActiveTab('achievements');
      } else if (window.location.hash === '#experience') {
        setActiveTab('experience');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-primary-ink mb-2">Experience</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Work and recognition
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Engineering internships, freelance software delivery, and verified contest outcomes.
          </p>
        </Reveal>

        <div className="mb-10">
          <AnimatedTabBar
            tabs={experienceTabs}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="experience-section-tab"
          />
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'experience' ? (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_UNSLOP }}
              className="space-y-6"
            >
              {experiences.map((exp) => {
                const Icon = exp.icon;
                return (
                  <article
                    key={`${exp.company}-${exp.role}`}
                    className="rounded-2xl border border-border bg-card hover:border-border-strong transition-colors duration-150 p-6 sm:p-8"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-border">
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 rounded-xl bg-surface border border-border text-primary-ink shrink-0">
                          <Icon className="w-5 h-5" strokeWidth={1.5} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                              {exp.role}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface text-foreground border border-border">
                              {exp.status}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-primary-ink mt-1">{exp.company}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-muted-foreground tabular-nums shrink-0">
                        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                          <Calendar className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                          <span>{exp.date}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    <div className="p-4 sm:p-5 rounded-xl bg-surface border border-border space-y-2 mb-5">
                      {exp.highlights.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-primary-ink shrink-0 mt-1"
                            strokeWidth={1.5}
                          />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface text-foreground border border-border"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap shrink-0 self-start sm:self-auto">
                        {exp.credentialId && (
                          <span className="px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-mono text-muted-foreground">
                            {exp.credentialId}
                          </span>
                        )}

                        {exp.verifyUrl && (
                          <a
                            href={exp.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-medium bg-surface hover:bg-surface-raised text-foreground border border-border-strong transition-colors duration-150"
                          >
                            <ShieldCheck className="w-4 h-4 text-primary-ink" strokeWidth={1.5} />
                            <span>{exp.verifyLabel ?? 'Verify'}</span>
                            <ExternalLink
                              className="w-3.5 h-3.5 text-muted-foreground"
                              strokeWidth={1.5}
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_UNSLOP }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {achievements.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="p-6 rounded-2xl border border-border bg-card hover:border-border-strong transition-colors duration-150 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface text-muted-foreground border border-border">
                          {item.category}
                        </span>
                        <div className="text-right tabular-nums">
                          <div className="text-sm font-semibold text-foreground">{item.metric}</div>
                          <div className="text-xs text-muted-foreground">{item.metricLabel}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-surface border border-border text-primary-ink shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-base font-semibold text-foreground leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {item.externalLink ? 'Public platform record' : 'Verified portfolio record'}
                      </span>
                      {item.externalLink ? (
                        <a
                          href={item.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-primary-ink hover:underline"
                        >
                          <span>Verify profile</span>
                          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </a>
                      ) : item.internalHref ? (
                        <Link
                          href={item.internalHref}
                          className="inline-flex items-center gap-1 font-medium text-primary-ink hover:underline"
                        >
                          <span>Inspect document</span>
                        </Link>
                      ) : (
                        <span className="font-medium text-foreground">Scorecard verified</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
