'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, Cpu, Code2, CheckCircle2 } from 'lucide-react';
import {
  AnimatedTabBar,
  EASE_UNSLOP,
  Reveal,
  type TabOption,
} from '@/components/shared/MotionPrimitives';

type AboutTabId = 'academics' | 'systems' | 'dsa';

const tabs: {
  id: AboutTabId;
  label: string;
  icon: typeof GraduationCap;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}[] = [
  {
    id: 'academics',
    label: 'Academics',
    icon: GraduationCap,
    eyebrow: 'Academic record',
    title: "9.53 CGPA and 2nd College Topper at JSPM's BSIOTR",
    description:
      "My engineering foundation is built on consistent computer science coursework. At JSPM's Bhivarabai Sawant Institute of Technology & Research (BSIOTR), Pune, I maintain a 9.53 CGPA (FY 10.0, SY 9.32, TY 9.29) and rank 2nd across the institute. Previously I placed 2nd in HSC Science (65.50%) at Jogeshwari Mata Jr. College and scored 92.90 percentile in MHT-CET.",
    highlights: [
      "9.53 CGPA in B.E. Computer Engineering (2023–2027) — FY 10.0, SY 9.32, TY 9.29.",
      'Ranked 2nd College Topper across the engineering cohort at BSIOTR, Pune.',
      'HSC 2nd College Topper (65.50%) and 92.90 percentile in MHT-CET.',
      'Coursework focus in Operating Systems, Database Management Systems, and Java OOP.',
    ],
  },
  {
    id: 'systems',
    label: 'Systems & AI',
    icon: Cpu,
    eyebrow: 'Engineering practice',
    title: 'Shipping ANTARIKSH-OS, LoanIQ, SkyBanking, and full-stack software',
    description:
      'I build end-to-end systems from relational database schemas to low-latency frontends. Across ANTARIKSH-OS, LoanIQ, SkyBanking, Vision Kirana, TaskFlow, and TechPulse, I focus on deterministic APIs, biometric and cryptographic security workflows, and production deployments alongside internships and freelance client work.',
    highlights: [
      'ANTARIKSH-OS: Edge AI mission intelligence platform with Next.js, FastAPI, PyTorch, and ONNX.',
      'LoanIQ: Automated loan origination with PAN OCR, MediaPipe facial liveness, and PDF sanction letters.',
      'Internships at Pluto Academy (MERN Stack), AICTE Oasis Infobyte (Java Star Performer), and Talent Battle.',
      'Freelance delivery: Designing, shipping, and maintaining production client web applications.',
    ],
  },
  {
    id: 'dsa',
    label: 'Problem Solving',
    icon: Code2,
    eyebrow: 'Algorithms and CS',
    title: '302+ DSA problems solved and CodeVita Global Rank 2143',
    description:
      'Algorithmic practice keeps my backend code deterministic and predictable under concurrency. Writing primarily in Java, I have solved over 302 problems across LeetCode and CodeChef, placed 2143 globally in TCS CodeVita Season 13, scored 68.82% IT Foundation / 62.64% Java in TCS iON NQT-IT, and maintained 50-Day and 100-Day LeetCode consistency badges.',
    highlights: [
      'Global Rank 2143 in Season 13 of the TCS CodeVita coding competition.',
      '302+ solved problems across LeetCode (@shivshankar_Mali) and CodeChef (@shiv_core).',
      'TCS iON NQT-IT verified scores: 68.82% IT Foundation and 62.64% Java Programming.',
      'Consistent depth in graph traversal, dynamic programming, and time-space tradeoffs.',
    ],
  },
];

const tabOptions: TabOption<AboutTabId>[] = tabs.map((t) => ({
  id: t.id,
  label: t.label,
  icon: t.icon,
}));

const metrics = [
  { value: '9.53', label: 'Overall CGPA' },
  { value: '302+', label: 'DSA solved' },
  { value: '2143', label: 'CodeVita rank' },
  { value: '#2', label: 'BSIOTR rank' },
];

const coreStack = ['Java 17/21', 'Next.js', 'PyTorch', 'FastAPI', 'PostgreSQL', 'Docker'];

export default function About() {
  const [activeTabId, setActiveTabId] = useState<AboutTabId>('academics');
  const currentTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-primary-ink mb-2">About</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Background and engineering focus
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Grounded in computer science theory, competitive programming, and full-stack product
            delivery.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal
            delay={0.04}
            className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-4 pb-6 border-b border-border mb-6">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border border-border-strong bg-surface p-0.5 shrink-0">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-surface-raised">
                  <Image
                    src="https://github.com/shiv123-coder.png"
                    alt="Shivshankar Mali"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground tracking-tight">
                  Shivshankar Mali
                </h3>
                <p className="text-sm text-muted-foreground">
                  B.E. Computer Engineering · Class of 2027
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">JSPM&apos;s BSIOTR, Pune</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {metrics.map((m) => (
                <div key={m.label} className="p-4 rounded-xl bg-surface border border-border">
                  <div className="text-2xl font-semibold text-foreground tabular-nums tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-border">
              <div className="text-xs font-medium text-muted-foreground mb-3">Primary tools</div>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface text-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="mb-8">
              <AnimatedTabBar
                tabs={tabOptions}
                activeId={activeTabId}
                onChange={setActiveTabId}
                layoutId="about-active-tab"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_UNSLOP }}
              >
                <p className="text-xs font-medium text-primary-ink mb-2">{currentTab.eyebrow}</p>
                <h3 className="text-2xl font-semibold text-foreground tracking-tight mb-4 leading-snug">
                  {currentTab.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  {currentTab.description}
                </p>

                <div className="p-5 rounded-xl bg-surface border border-border space-y-2.5">
                  <div className="text-xs font-medium text-foreground mb-1">Key points</div>
                  {currentTab.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-primary-ink shrink-0 mt-1"
                        strokeWidth={1.5}
                      />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
