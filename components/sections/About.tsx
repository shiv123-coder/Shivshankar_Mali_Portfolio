'use client';

import { useState } from 'react';
import Image from 'next/image';
import { GraduationCap, Cpu, Code2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  {
    id: 'academics',
    label: 'Academics',
    icon: GraduationCap,
    eyebrow: 'Academic record',
    title: "9.53 CGPA and 2nd College Topper at JSPM's BSIOTR",
    description:
      "My engineering work rests on steady academic preparation in core computer science. At JSPM's Bhivarabai Sawant Institute of Technology & Research (BSIOTR), Pune, I hold a 9.53 CGPA and rank 2nd across the institute. Before university, I placed 2nd in HSC Science at Jogeshwari Mata Jr. College and scored 92.90 percentile in MHT-CET.",
    highlights: [
      "9.53 CGPA in B.E. Computer Engineering (2023–2027) at JSPM's BSIOTR, Pune.",
      'Ranked 2nd College Topper across the engineering cohort.',
      'HSC 2nd College Topper at Jogeshwari Mata Jr. College with 92.90 percentile in MHT-CET.',
      'Coursework focus in Operating Systems, Database Management Systems, and Java 21 OOP.',
    ],
  },
  {
    id: 'systems',
    label: 'Systems & AI',
    icon: Cpu,
    eyebrow: 'Engineering practice',
    title: 'Shipping ANTARIKSH-OS, LoanIQ, and production web software',
    description:
      'I prefer learning systems by building complete software from backend schemas to user interfaces. I am currently developing ANTARIKSH-OS, an edge-native platform for satellite earth observation, SAR cloud removal, and disaster response on local hardware. Earlier projects include LoanIQ for automated KYC underwriting and VisionKirana for store-shelf credit scoring, alongside freelance client work.',
    highlights: [
      'ANTARIKSH-OS: Edge AI platform running PyTorch, ONNX, and FFT pipelines on local hardware.',
      'LoanIQ: End-to-end loan origination combining PAN OCR, facial liveness verification, and risk scoring.',
      'VisionKirana: Retail micro-lending risk evaluation using computer vision on shelf inventory photos.',
      'Freelance delivery: Designing, deploying, and maintaining full-stack applications for commercial clients.',
    ],
  },
  {
    id: 'dsa',
    label: 'Problem Solving',
    icon: Code2,
    eyebrow: 'Algorithms and CS',
    title: '300+ DSA problems solved and CodeVita Global Rank 2143',
    description:
      'Regular algorithmic practice keeps my backend code fast and predictable under load. Working primarily in Java, I have solved more than 300 data-structure and algorithm problems on LeetCode and CodeChef, placed 2143 globally in TCS CodeVita Season 13, and earned consecutive 50-Day and 100-Day LeetCode consistency badges.',
    highlights: [
      'Global Rank 2143 in Season 13 of the TCS CodeVita coding competition.',
      '300+ solved problems across LeetCode (@shivshankar_Mali) and CodeChef (@shiv_core).',
      'LeetCode 100 Days Challenge and consecutive 50 Days Badges (2025 & 2026).',
      'Practical depth in graph traversal, dynamic programming, and asymptotic complexity analysis.',
    ],
  },
];

const metrics = [
  { value: '9.53', label: 'Overall CGPA' },
  { value: '300+', label: 'DSA solved' },
  { value: '2143', label: 'CodeVita rank' },
  { value: '#2', label: 'BSIOTR rank' },
];

const coreStack = ['Java 21', 'Next.js', 'PyTorch', 'FastAPI', 'PostgreSQL', 'Docker'];

export default function About() {
  const [activeTabId, setActiveTabId] = useState('academics');
  const currentTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-surface text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-primary-ink mb-2">About</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Background and engineering focus
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Grounded in computer science theory, competitive programming, and full-stack product
            delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-4 pb-6 border-b border-border mb-6">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border border-border bg-surface shrink-0">
                <Image
                  src="https://github.com/shiv123-coder.png"
                  alt="Shivshankar Mali"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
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
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div
              role="tablist"
              aria-label="About categories"
              className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-surface border border-border mb-8"
            >
              {tabs.map((tab) => {
                const isSelected = tab.id === activeTabId;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={cn(
                      'inline-flex h-9 items-center gap-2 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer',
                      isSelected
                        ? 'bg-card text-foreground shadow-sm border border-border'
                        : 'text-muted-foreground hover:text-foreground border border-transparent'
                    )}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
