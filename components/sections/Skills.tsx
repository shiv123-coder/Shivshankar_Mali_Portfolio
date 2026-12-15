'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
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
  SiLaravel,
  SiSpringboot,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import { cn } from '@/lib/utils';
import {
  AnimatedTabBar,
  EASE_UNSLOP,
  Reveal,
  StaggerItem,
  StaggerList,
  type TabOption,
} from '@/components/shared/MotionPrimitives';

type CategoryId = 'all' | 'frontend' | 'backend' | 'database' | 'ai_tools';

interface SkillItem {
  name: string;
  category: CategoryId;
  icon: IconType;
  tag: string;
  context: string;
}

const filterTabs: TabOption<CategoryId>[] = [
  { id: 'all', label: 'All', icon: Layers, count: 24 },
  { id: 'frontend', label: 'Frontend', icon: Layout, count: 6 },
  { id: 'backend', label: 'Backend', icon: Terminal, count: 8 },
  { id: 'database', label: 'Data & Cloud', icon: Database, count: 5 },
  { id: 'ai_tools', label: 'AI & DevOps', icon: Cpu, count: 5 },
];

const corePillars = [
  {
    title: 'Java & Algorithms',
    badge: 'Algorithms',
    icon: FaJava,
    description:
      'Primary language for competitive programming and backend services. 302+ solved problems across LeetCode and CodeChef; CodeVita Rank 2143.',
    highlights: [
      '302+ DSA problems solved',
      'TCS CodeVita Global Rank 2143',
      'Spring Boot, Servlets & JDBC',
      'AES-256 & PreparedStatements',
    ],
  },
  {
    title: 'Next.js & React',
    badge: 'Frontend',
    icon: SiNextdotjs,
    description:
      'Production web applications using React 19, TypeScript, and Tailwind CSS with server rendering and accessible keyboard workflows.',
    highlights: [
      'React 19 & App Router',
      'Server Components (RSC)',
      'Strict TypeScript',
      'Responsive light & dark themes',
    ],
  },
  {
    title: 'Edge AI & Computer Vision',
    badge: 'AI Systems',
    icon: SiPytorch,
    description:
      'Building ANTARIKSH-OS for local satellite observation and LoanIQ OCR/biometric underwriting alongside Vision Kirana CV pipelines.',
    highlights: [
      'ANTARIKSH-OS Edge AI',
      'OpenCV & MediaPipe liveness',
      'PyTorch & ONNX Runtime',
      'Explainable risk scoring',
    ],
  },
  {
    title: 'Relational Data & APIs',
    badge: 'Backend',
    icon: SiPostgresql,
    description:
      'ACID-compliant schema modeling, indexed SQL queries, REST services across FastAPI, Spring Boot, Express, Laravel, and Docker.',
    highlights: [
      'PostgreSQL, MySQL 8 & MongoDB',
      'FastAPI, Express & Laravel',
      'Dockerized deployments',
      'JWT, bcrypt & RBAC auth',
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
    context: 'Spring & layout UI motion',
  },
  {
    name: 'Vite & PWA',
    category: 'frontend',
    icon: SiReact,
    tag: 'Build tool',
    context: 'Offline-capable web apps',
  },
  {
    name: 'Java 17/21',
    category: 'backend',
    icon: FaJava,
    tag: 'Primary',
    context: '302+ DSA & backend APIs',
  },
  {
    name: 'Spring Boot',
    category: 'backend',
    icon: SiSpringboot,
    tag: 'Enterprise',
    context: 'SkyBanking REST & JDBC',
  },
  {
    name: 'Python',
    category: 'backend',
    icon: SiPython,
    tag: 'AI & APIs',
    context: 'FastAPI & model workers',
  },
  {
    name: 'FastAPI',
    category: 'backend',
    icon: SiFastapi,
    tag: 'API server',
    context: 'Async Python inference',
  },
  {
    name: 'Node.js',
    category: 'backend',
    icon: SiNodedotjs,
    tag: 'Runtime',
    context: 'MERN & event-driven services',
  },
  {
    name: 'Express.js',
    category: 'backend',
    icon: SiExpress,
    tag: 'REST',
    context: 'LoanIQ, DriveZone, TechPulse',
  },
  {
    name: 'PHP & Laravel',
    category: 'backend',
    icon: SiLaravel,
    tag: 'MVC',
    context: 'MidwayCafe ordering stack',
  },
  {
    name: 'C++',
    category: 'backend',
    icon: SiCplusplus,
    tag: 'Systems',
    context: 'Pointers & STL algorithms',
  },
  {
    name: 'PostgreSQL',
    category: 'database',
    icon: SiPostgresql,
    tag: 'Relational',
    context: 'ACID & indexed schemas',
  },
  {
    name: 'MySQL 8',
    category: 'database',
    icon: SiMysql,
    tag: 'SQL',
    context: 'JDBC & transactional schemas',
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
    context: 'Atlas aggregations & indexing',
  },
  {
    name: 'Firebase',
    category: 'database',
    icon: SiFirebase,
    tag: 'Cloud',
    context: 'Firestore & real-time storage',
  },
  {
    name: 'PyTorch',
    category: 'ai_tools',
    icon: SiPytorch,
    tag: 'ML',
    context: 'ANTARIKSH-OS edge inference',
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
    context: 'Reproducible app builds',
  },
  {
    name: 'Git & GitHub',
    category: 'ai_tools',
    icon: SiGithub,
    tag: 'VCS',
    context: 'Branching & release CI',
  },
  {
    name: 'Postman',
    category: 'ai_tools',
    icon: SiPostman,
    tag: 'Testing',
    context: 'API contract verification',
  },
];

const languageBreakdown = [
  { name: 'Java', pct: 45, note: 'DSA & services', color: 'bg-foreground' },
  { name: 'TypeScript', pct: 25, note: 'Next.js & UI', color: 'bg-primary' },
  {
    name: 'JavaScript',
    pct: 15,
    note: 'MERN & Node',
    color: 'bg-amber-700/75 dark:bg-amber-400/80',
  },
  { name: 'Python', pct: 10, note: 'FastAPI & PyTorch', color: 'bg-foreground/55' },
  { name: 'PHP / C++', pct: 5, note: 'Laravel & STL', color: 'bg-foreground/35' },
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
        <Reveal className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-primary-ink mb-2">Skills</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Technical stack
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Technologies used across algorithmic problem solving, full-stack web architecture, and
            edge computer vision.
          </p>
        </Reveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {corePillars.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem
                key={card.title}
                className="p-6 rounded-2xl border border-border bg-card hover:border-border-strong transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-xl bg-surface border border-border text-primary-ink">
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
              </StaggerItem>
            );
          })}
        </StaggerList>

        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Tools by domain</h3>

          <AnimatedTabBar
            tabs={filterTabs}
            activeId={activeCategory}
            onChange={setActiveCategory}
            layoutId="skills-filter-tab"
          />
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-14"
        >
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE_UNSLOP }}
                className="p-4 rounded-xl border border-border bg-card hover:border-border-strong transition-colors duration-150 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-lg bg-surface border border-border text-foreground shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground truncate">
                    {skill.tag}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground leading-tight">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-snug">{skill.context}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <Reveal className="p-6 sm:p-8 rounded-2xl border border-border bg-card">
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
        </Reveal>
      </div>
    </section>
  );
}
