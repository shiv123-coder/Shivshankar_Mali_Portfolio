'use client';

import { useState, useEffect } from 'react';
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
import { cn } from '@/lib/utils';

type TabId = 'experience' | 'achievements';

const experiences = [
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
    certificate: '',
    icon: Code2,
  },
  {
    role: 'Java & Data Structures Intern',
    company: 'Talent Battle Pvt. Ltd.',
    date: 'July 2025',
    status: 'Completed',
    location: 'Pune, Maharashtra',
    description:
      'Algorithmic engineering internship focused on core data structures, asymptotic complexity, and object-oriented Java 21 design.',
    highlights: [
      'Applied Java 21 collections, multithreading, and object-oriented design patterns.',
      'Implemented trees, graphs, heaps, and hash-based structures with complexity tuning.',
      'Solved 100+ algorithmic exercises in preparation for TCS CodeVita Season 13.',
    ],
    tech: ['Java 21', 'Data Structures', 'Algorithms', 'OOP', 'Collections'],
    certificate:
      'https://drive.google.com/file/d/1qzONcMVjVLykMn06f6GnNJDo4S2D311v/view?usp=sharing',
    icon: Briefcase,
  },
  {
    role: 'Java Development Intern',
    company: 'Oasis Infobyte',
    date: '2024',
    status: 'Completed',
    location: 'Remote, India',
    description:
      'Built modular backend Java utilities and database-backed desktop and console applications.',
    highlights: [
      'Developed service layers, input validation, and MySQL persistence using JDBC.',
      'Structured projects around clear separation of concerns and exception handling.',
      'Managed version control workflows and documentation via Git and GitHub.',
    ],
    tech: ['Java', 'JDBC', 'MySQL', 'Clean Architecture', 'Git'],
    certificate:
      'https://drive.google.com/file/d/1uV9Ec-MV_9EkuHjdvtsWhNtTsC1ZLwuj/view?usp=sharing',
    icon: Briefcase,
  },
];

const achievements = [
  {
    title: 'TCS CodeVita Season 13 — Global Rank 2143',
    category: 'Global contest',
    description:
      'Placed 2143 globally in Season 13 of the TCS CodeVita collegiate programming contest among 100,000+ participants.',
    metric: 'Rank 2143',
    metricLabel: 'Global standing',
    link: 'https://drive.google.com/file/d/1rH2a06f-mDsVEqGgX6KnBwNgQuLwVV1B/view?usp=sharing',
    icon: Trophy,
  },
  {
    title: 'BSIOTR 2nd College Topper',
    category: 'Academics',
    description:
      "Ranked 2nd across JSPM's BSIOTR Pune with a 9.53 CGPA in Computer Engineering, following a 2nd place HSC finish and 92.90 percentile in MHT-CET.",
    metric: '9.53 CGPA',
    metricLabel: 'Institute rank #2',
    link: '',
    icon: Award,
  },
  {
    title: '300+ Algorithmic Problems Solved',
    category: 'Competitive coding',
    description:
      'Solved 300+ DSA challenges across LeetCode (@shivshankar_Mali) and CodeChef (@shiv_core), including a 109-day max streak and 50-day badges.',
    metric: '300+ solved',
    metricLabel: '109-day streak',
    link: 'https://leetcode.com/u/shivshankar_Mali/',
    icon: SiLeetcode,
  },
  {
    title: 'TenZorX AI Hackathon Finalist — LoanIQ',
    category: 'Hackathon',
    description:
      'Built LoanIQ with Team CodeStorm, combining PAN OCR extraction, facial liveness checks, and explainable underwriting risk scoring.',
    metric: 'Finalist',
    metricLabel: 'AI underwriting',
    link: 'https://drive.google.com/file/d/1HUlUk8fwqefLBVxeIl4censhd-O7jdY6/view?usp=sharing',
    icon: Trophy,
  },
  {
    title: 'VYOMA 2026 National Prototype',
    category: 'Innovation',
    description:
      'Awarded 1st Runner Up for Mukti Portal, a verifiable trust and credit-readiness platform for informal sector workers.',
    metric: '1st Runner Up',
    metricLabel: 'Social impact',
    link: 'https://drive.google.com/file/d/1lhM2ur-aR0Zgo9dAX3g1G5qyL9Rt7902/view?usp=sharing',
    icon: Award,
  },
  {
    title: 'MaTPO National Aptitude Idol 2025',
    category: 'National',
    description:
      'Earned national certification in quantitative and logical aptitude from the Maharashtra Training and Placement Officers association.',
    metric: 'Certified',
    metricLabel: 'Aptitude idol',
    link: 'https://drive.google.com/file/d/1e7Ol6XY2tbdIbbPpOXzWvZqQlFrdBOVI/view?usp=sharing',
    icon: Award,
  },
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
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-primary-ink mb-2">Experience</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Work and recognition
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Client development, software engineering internships, and verified contest results.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-card border border-border mb-10">
          <button
            type="button"
            onClick={() => setActiveTab('experience')}
            className={cn(
              'inline-flex h-9 items-center gap-2 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer',
              activeTab === 'experience'
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Briefcase className="w-4 h-4" strokeWidth={1.5} />
            <span>Work experience</span>
            <span className="font-mono text-xs tabular-nums opacity-80">{experiences.length}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('achievements')}
            className={cn(
              'inline-flex h-9 items-center gap-2 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer',
              activeTab === 'achievements'
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Trophy className="w-4 h-4" strokeWidth={1.5} />
            <span>Honors</span>
            <span className="font-mono text-xs tabular-nums opacity-80">{achievements.length}</span>
          </button>
        </div>

        {activeTab === 'experience' ? (
          <div className="space-y-6">
            {experiences.map((exp) => {
              const Icon = exp.icon;
              return (
                <article
                  key={exp.role}
                  className="rounded-2xl border border-border bg-card p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-border">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-xl bg-surface border border-border text-muted-foreground shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                            {exp.role}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface text-muted-foreground border border-border">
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

                    {exp.certificate && (
                      <a
                        href={exp.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-medium bg-surface hover:bg-surface-raised text-foreground border border-border transition-colors duration-150 shrink-0 self-start sm:self-auto"
                      >
                        <ShieldCheck className="w-4 h-4 text-primary-ink" strokeWidth={1.5} />
                        <span>Certificate</span>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-muted-foreground"
                          strokeWidth={1.5}
                        />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 rounded-2xl border border-border bg-card flex flex-col justify-between"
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
                      <div className="p-2 rounded-lg bg-surface border border-border text-muted-foreground shrink-0">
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
                      {item.link ? 'External record' : 'Institutional record'}
                    </span>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary-ink hover:underline"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    ) : (
                      <span className="font-medium text-foreground">Verified</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
