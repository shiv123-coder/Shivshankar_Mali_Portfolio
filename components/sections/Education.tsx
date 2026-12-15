'use client';

import { GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Reveal, StaggerItem, StaggerList } from '@/components/shared/MotionPrimitives';

interface EducationItem {
  degree: string;
  institution: string;
  university?: string;
  period: string;
  score: string;
  scoreLabel: string;
  location: string;
  status: 'In progress' | 'Completed';
  honors: string[];
  coursework?: string[];
  description: string;
}

const educationJourney: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: "JSPM's Bhivarabai Sawant Institute of Technology & Research (BSIOTR)",
    university: 'Savitribai Phule Pune University (SPPU)',
    period: '2023 – 2027',
    score: '9.53 CGPA',
    scoreLabel: 'FY 10.0 · SY 9.32 · TY 9.29',
    location: 'Pune, Maharashtra',
    status: 'In progress',
    honors: [
      'Ranked 2nd College Topper across the engineering cohort',
      'Maintained 9.53 CGPA across completed semesters (FY 10.0, SY 9.32, TY 9.29 SGPA)',
      'TCS CodeVita Season 13 Global Rank 2143 while representing BSIOTR',
      'Lead developer of ANTARIKSH-OS edge AI platform',
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java)',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Theory of Computation',
    ],
    description:
      'Four-year undergraduate program covering systems architecture, algorithms, databases, and applied software engineering.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) — Class XII Science',
    institution: 'Jogeshwari Mata Secondary & Higher Secondary College',
    university: 'Maharashtra State Board (MSBSHSE)',
    period: '2021 – 2023',
    score: '65.50% · 92.90 %ile',
    scoreLabel: 'HSC Board · MHT-CET',
    location: 'Maharashtra, India',
    status: 'Completed',
    honors: [
      'Scored 65.50% aggregate in MSBSHSE Class XII Board Examinations',
      'Placed 2nd College Topper at Jogeshwari Mata Jr. College',
      'Scored 92.90 percentile in MHT-CET state engineering entrance',
    ],
    coursework: [
      'Higher Mathematics & Calculus',
      'Physics',
      'Chemistry',
      'Computer Science Fundamentals',
    ],
    description:
      'Pre-engineering track focused on calculus, analytical geometry, and core computer science fundamentals.',
  },
  {
    degree: 'Secondary School Certificate (SSC) — Class X',
    institution: 'Janata Vidyalaya, Pimpri Sandas',
    university: 'Maharashtra State Board (MSBSHSE)',
    period: '2020 – 2021',
    score: '84.81%',
    scoreLabel: 'SSC board score',
    location: 'Pimpri Sandas, Pune',
    status: 'Completed',
    honors: [
      'Scored 84.81% aggregate in MSBSHSE SSC Examination',
      'Awarded First Class with Distinction',
    ],
    description:
      'Completed secondary schooling with First Class Distinction in Mathematics and Science.',
  },
];

const academicMetrics = [
  {
    value: '9.53',
    label: 'Overall CGPA',
    subtitle: 'FY 10.0 · SY 9.32 · TY 9.29',
  },
  {
    value: 'Rank #2',
    label: 'BSIOTR 2nd Topper',
    subtitle: "JSPM's BSIOTR, Pune",
  },
  {
    value: '92.90%',
    label: 'MHT-CET percentile',
    subtitle: 'HSC Board: 65.50%',
  },
  {
    value: 'Rank #2',
    label: 'HSC 2nd Topper',
    subtitle: 'Jogeshwari Mata Jr. College',
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 bg-background text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-primary-ink mb-2">Education</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Academic record
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Consistent college topper standing alongside coursework in core computing theory and
            mathematics.
          </p>
        </Reveal>

        <StaggerList className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {academicMetrics.map((m) => (
            <StaggerItem
              key={m.label}
              className="p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors duration-150"
            >
              <div className="text-2xl sm:text-3xl font-semibold text-foreground tabular-nums tracking-tight">
                {m.value}
              </div>
              <div className="text-sm font-medium text-foreground mt-2">{m.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{m.subtitle}</div>
            </StaggerItem>
          ))}
        </StaggerList>

        <div className="space-y-6">
          {educationJourney.map((item, idx) => (
            <Reveal
              key={item.degree}
              delay={idx * 0.05}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 mb-6 border-b border-border">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-card border border-border text-primary-ink shrink-0">
                    <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                        {item.degree}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-card text-muted-foreground border border-border">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-primary-ink mt-1">{item.institution}</p>
                    {item.university && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Affiliated with {item.university}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end lg:gap-1.5 shrink-0">
                  <div className="px-3 py-1.5 rounded-lg bg-card border border-border text-sm font-semibold text-foreground tabular-nums">
                    {item.score}{' '}
                    <span className="font-normal text-xs text-muted-foreground">
                      · {item.scoreLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{item.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                {item.description}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-card border border-border space-y-2">
                  <div className="text-xs font-medium text-foreground mb-1">Distinctions</div>
                  {item.honors.map((honor, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-primary-ink shrink-0 mt-1"
                        strokeWidth={1.5}
                      />
                      <span>{honor}</span>
                    </div>
                  ))}
                </div>

                {item.coursework && item.coursework.length > 0 && (
                  <div className="lg:col-span-5">
                    <div className="text-xs font-medium text-muted-foreground mb-2.5">
                      Core coursework
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-card text-foreground border border-border"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
