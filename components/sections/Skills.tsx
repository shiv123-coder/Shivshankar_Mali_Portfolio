'use client';

import { useState } from 'react';
import { Terminal, Cpu, Layers, CheckCircle2, Database, Layout } from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiPython,
  SiPytorch,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiDocker,
  SiGithub,
  SiOpencv,
  SiPostman,
  SiCplusplus,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type CategoryId = 'all' | 'frontend' | 'backend' | 'database' | 'ai_tools';

interface SkillItem {
  name: string;
  category: CategoryId;
  icon: IconType;
  tag: string;
  context: string;
}

const filterTabs: {
  id: CategoryId;
  label: string;
  icon: LucideIcon;
  count: number;
}[] = [
  { id: 'all', label: 'All', icon: Layers, count: 22 },
  { id: 'frontend', label: 'Frontend', icon: Layout, count: 6 },
  { id: 'backend', label: 'Backend', icon: Terminal, count: 6 },
  { id: 'database', label: 'Data & Cloud', icon: Database, count: 5 },
  { id: 'ai_tools', label: 'AI & DevOps', icon: Cpu, count: 5 },
];

const corePillars = [
  {
    title: 'Java 21 & Algorithms',
    badge: 'Algorithms',
    icon: FaJava,
    description:
      'Primary language for competitive programming and backend services. 300+ solved problems across LeetCode and CodeChef; CodeVita Rank 2143.',
    highlights: [
      '300+ DSA problems solved',
      'TCS CodeVita Global Rank 2143',
      'Multithreading & Collections',
      'Jakarta Servlets & JDBC',
    ],
  },
  {
    title: 'Next.js & React',
    badge: 'Frontend',
    icon: SiNextdotjs,
    description:
      'Production web applications using React 19, TypeScript, and Tailwind CSS with server rendering and incremental revalidation.',
    highlights: [
      'React 19 & App Router',
      'Server Components (RSC)',
      'Strict TypeScript',
      'Responsive light/dark systems',
    ],
  },
  {
    title: 'Edge AI & Computer Vision',
    badge: 'AI Systems',
    icon: SiPytorch,
    description:
      'Building ANTARIKSH-OS for local satellite radar cloud removal with FFT and PyTorch, alongside LoanIQ OCR underwriting pipelines.',
    highlights: [
      'ANTARIKSH-OS Edge AI',
      'OpenCV preprocessing',
      'PyTorch & ONNX Runtime',
      'Explainable risk scoring',
    ],
  },
  {
    title: 'Relational Data & APIs',
    badge: 'Backend',
    icon: SiPostgresql,
    description:
      'ACID-compliant schema modeling, indexed SQL queries, REST services in FastAPI and Express, and containerized Docker deployments.',
    highlights: [
      'PostgreSQL & MySQL',
      'FastAPI & Express.js',
      'Docker workflows',
      'GitHub Actions CI/CD',
    ],
  },
];

const allSkills: SkillItem[] = [
  {
    name: 'React 19',
    category: 'frontend',
    icon: SiReact,
    tag: 'UI library',
    context: 'Client & Server Components',
  },
  {
    name: 'Next.js 16',
    category: 'frontend',
    icon: SiNextdotjs,
    tag: 'Framework',
    context: 'App Router, SSR & ISR',
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    icon: SiTypescript,
    tag: 'Language',
    context: 'End-to-end type safety',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: SiTailwindcss,
    tag: 'Styling',
    context: 'Tokenized design systems',
  },
  {
    name: 'Framer Motion',
    category: 'frontend',
    icon: SiFramer,
    tag: 'Motion',
    context: 'UI transitions',
  },
  {
    name: 'Vite & PWA',
    category: 'frontend',
    icon: SiReact,
    tag: 'Build tool',
    context: 'Offline-capable web apps',
  },
  {
    name: 'Java 21',
    category: 'backend',
    icon: FaJava,
    tag: 'Primary',
    context: '300+ DSA · Enterprise backend',
  },
  {
    name: 'Python',
    category: 'backend',
    icon: SiPython,
    tag: 'AI & APIs',
    context: 'FastAPI · Model pipelines',
  },
  {
    name: 'FastAPI',
    category: 'backend',
    icon: SiFastapi,
    tag: 'API server',
    context: 'Async Python services',
  },
  {
    name: 'Node.js',
    category: 'backend',
    icon: SiNodedotjs,
    tag: 'Runtime',
    context: 'Full-stack services',
  },
  {
    name: 'Express.js',
    category: 'backend',
    icon: SiExpress,
    tag: 'REST',
    context: 'LoanIQ & microservices',
  },
  {
    name: 'C++',
    category: 'backend',
    icon: SiCplusplus,
    tag: 'Systems',
    context: 'Memory & pointers',
  },
  {
    name: 'PostgreSQL',
    category: 'database',
    icon: SiPostgresql,
    tag: 'Relational',
    context: 'ACID · Indexed queries',
  },
  {
    name: 'MySQL',
    category: 'database',
    icon: SiMysql,
    tag: 'SQL',
    context: 'Relational schema design',
  },
  {
    name: 'Supabase',
    category: 'database',
    icon: SiSupabase,
    tag: 'Postgres BaaS',
    context: 'Auth & row-level security',
  },
  {
    name: 'MongoDB',
    category: 'database',
    icon: SiMongodb,
    tag: 'Document',
    context: 'Aggregations & schemas',
  },
  {
    name: 'Firebase',
    category: 'database',
    icon: SiFirebase,
    tag: 'Cloud',
    context: 'Firestore & storage',
  },
  {
    name: 'PyTorch',
    category: 'ai_tools',
    icon: SiPytorch,
    tag: 'ML',
    context: 'ANTARIKSH-OS models',
  },
  {
    name: 'OpenCV',
    category: 'ai_tools',
    icon: SiOpencv,
    tag: 'Vision',
    context: 'Image preprocessing & OCR',
  },
  {
    name: 'Docker',
    category: 'ai_tools',
    icon: SiDocker,
    tag: 'Containers',
    context: 'Reproducible builds',
  },
  {
    name: 'Git & GitHub',
    category: 'ai_tools',
    icon: SiGithub,
    tag: 'VCS',
    context: 'Branching & CI/CD',
  },
  {
    name: 'Postman',
    category: 'ai_tools',
    icon: SiPostman,
    tag: 'Testing',
    context: 'API integration suites',
  },
];

const languageBreakdown = [
  { name: 'Java', pct: 45, note: 'DSA & systems', color: 'bg-[#1d1d1f] dark:bg-[#f5f5f7]' },
  { name: 'TypeScript', pct: 25, note: 'Next.js & UI', color: 'bg-primary' },
  { name: 'JavaScript', pct: 15, note: 'MERN & Node', color: 'bg-foreground/45' },
  { name: 'Python', pct: 10, note: 'FastAPI & PyTorch', color: 'bg-foreground/25' },
  { name: 'C++ / PHP', pct: 5, note: 'Systems & MVC', color: 'bg-foreground/15' },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const filteredSkills =
    activeCategory === 'all' ? allSkills : allSkills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-primary-ink mb-2">Skills</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Technical stack
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Technologies used across algorithmic problem solving, full-stack web architecture, and
            edge computer vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {corePillars.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="p-6 rounded-2xl border border-border bg-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-xl bg-surface border border-border text-foreground">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface text-muted-foreground border border-border">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground tracking-tight mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border space-y-1.5">
                  {card.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-primary-ink shrink-0"
                        strokeWidth={1.5}
                      />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Tools by domain</h3>

          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={cn(
                    'inline-flex h-8 items-center gap-1.5 px-3 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer',
                    isSelected
                      ? 'bg-foreground text-background'
                      : 'bg-card text-muted-foreground hover:text-foreground border border-border'
                  )}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      'text-[11px] font-mono tabular-nums',
                      isSelected ? 'opacity-80' : 'text-muted-foreground'
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-14">
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="p-4 rounded-xl border border-border bg-card hover:border-border-strong transition-colors duration-150 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-lg bg-surface border border-border text-foreground">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground">{skill.tag}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground leading-tight">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{skill.context}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="text-base font-semibold text-foreground">
              Repository language distribution
            </h3>
            <span className="text-xs font-mono text-muted-foreground">
              GitHub and local workspaces
            </span>
          </div>

          <div className="flex h-2.5 w-full rounded-full overflow-hidden gap-0.5 mb-6 bg-surface">
            {languageBreakdown.map((lang) => (
              <div
                key={lang.name}
                style={{ width: `${lang.pct}%` }}
                className={lang.color}
                title={`${lang.name}: ${lang.pct}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {languageBreakdown.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-surface border border-border"
              >
                <span className={cn('w-2.5 h-2.5 rounded-full shrink-0', lang.color)} />
                <div>
                  <div className="text-xs font-semibold text-foreground tabular-nums">
                    {lang.name} ({lang.pct}%)
                  </div>
                  <div className="text-[11px] text-muted-foreground">{lang.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
