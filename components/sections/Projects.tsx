'use client';

import { useState, useEffect } from 'react';
import { ExternalLink, CheckCircle2, ArrowRight, X, Maximize2, Cpu } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

import muktiImg from '@/public/mukti-portal-preview.png';
import loaniqImg from '@/public/loaniq-preview.png';
import visionKiranaImg from '@/public/vision-kirana-preview.png';
import skybankingImg from '@/public/skybanking-preview.png';
import drivezoneImg from '@/public/drivezone-preview.png';
import midwaycafeImg from '@/public/midwaycafe-preview.png';
import coralReefImg from '@/public/coral-ai-login-page.png';

export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'enterprise';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: 'live' | 'prototype' | 'ongoing';
  statusBadge: string;
  tech: string[];
  highlights: string[];
  demo?: string;
  repo: string;
  caseStudy?: string;
  image?: StaticImageData;
  isOngoing?: boolean;
}

export const projectsList: ProjectItem[] = [
  {
    id: 'antariksh-os',
    title: 'ANTARIKSH-OS',
    subtitle: 'Edge-native earth observation and InSAR radar platform',
    description:
      'An edge-native AI architecture for satellite earth observation and disaster response. Implements radar-guided cloud removal, InSAR coherence flood mapping, and crop-stress vegetation indices tuned for offline inference on constrained hardware.',
    category: 'ai',
    categoryLabel: 'AI & Edge Systems',
    status: 'ongoing',
    statusBadge: 'Active development',
    tech: ['FastAPI', 'PyTorch', 'ONNX Runtime', 'FFT Analysis', 'Next.js', 'Docker'],
    highlights: [
      'Radar-guided cloud penetration and SAR despeckling pipeline for all-weather imaging.',
      'Local offline inference engine built for edge deployment during disaster outages.',
      'InSAR coherence flood displacement and spectral crop-stress analytics.',
    ],
    demo: '',
    repo: 'https://github.com/shiv123-coder/ANTARIKSH-OS',
    isOngoing: true,
  },
  {
    id: 'loaniq',
    title: 'LoanIQ',
    subtitle: 'Automated AI loan origination pipeline',
    description:
      'A loan origination platform automating end-to-end credit underwriting. Includes optical character recognition for identity document parsing, facial liveness verification, and explainable risk scoring.',
    category: 'ai',
    categoryLabel: 'AI & Full-Stack',
    status: 'live',
    statusBadge: 'Hackathon finalist',
    tech: ['React 19', 'FastAPI', 'Node.js', 'OpenCV', 'Firebase', 'NLP', 'Tailwind CSS'],
    highlights: [
      'Underwriting workflow shortening document review from 48 hours to under 45 seconds.',
      'Facial liveness validation guarding against impersonation and replay spoofing.',
      'NLP financial statement parsing with clear per-factor risk explanations.',
    ],
    demo: 'https://loan-iq-ai.vercel.app',
    repo: 'https://github.com/shiv123-coder/LoanIQ-AI',
    caseStudy: '/blog/engineering-loaniq',
    image: loaniqImg,
  },
  {
    id: 'mukti-portal',
    title: 'Mukti Portal',
    subtitle: 'Verifiable trust ecosystem for informal workers',
    description:
      'A digital trust platform empowering informal sector workers. Produces verifiable trust scores from work histories and peer validations so unbanked workers can document credibility for formal financial access.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    status: 'prototype',
    statusBadge: 'VYOMA 2026 merit',
    tech: ['React', 'Firebase', 'Node.js', 'Python', 'Tailwind CSS', 'REST APIs'],
    highlights: [
      '1st Runner Up (₹2,500 prize) at the VYOMA 2026 National Prototype Contest.',
      'Peer-to-peer validation workflow producing tamper-resistant trust ratings.',
      'Micro-finance portal connecting informal workers with community lenders.',
    ],
    demo: 'https://mukti-portal.vercel.app/',
    repo: 'https://github.com/shiv123-coder/Mukti-Portal',
    image: muktiImg,
  },
  {
    id: 'visionkirana',
    title: 'VisionKirana',
    subtitle: 'Computer vision intelligence for retail micro-lending',
    description:
      'A micro-lending assessment platform built to evaluate creditworthiness for neighborhood grocery stores. Uses computer vision to estimate shelf stock density and turnover without traditional bank statements.',
    category: 'ai',
    categoryLabel: 'Computer Vision',
    status: 'live',
    statusBadge: 'Live',
    tech: ['React 19', 'FastAPI', 'PostgreSQL', 'OpenCV', 'PyTorch', 'Docker'],
    highlights: [
      'Object detection estimating stock density and shelf replenishment cadence.',
      'Credit readiness score derived from visual inventory turnover metrics.',
      'Asynchronous FastAPI service backed by PostgreSQL storage.',
    ],
    demo: 'https://visionkirana.vercel.app/',
    repo: 'https://github.com/shiv123-coder/visionkirana',
    image: visionKiranaImg,
  },
  {
    id: 'skybanking',
    title: 'SkyBanking',
    subtitle: 'Core banking system in Java 21',
    description:
      'A banking application implementing ACID-compliant relational transactions to prevent double-spending, secure peer-to-peer transfers, and multi-factor OTP validation with audit logs.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Java',
    status: 'live',
    statusBadge: 'Java 21',
    tech: ['Java 21', 'Jakarta Servlets', 'PostgreSQL', 'Stripe API', 'Docker', 'Apache Tomcat'],
    highlights: [
      'Relational database transaction locks guaranteeing consistent account balances.',
      'Multi-factor OTP verification and encrypted session handling.',
      'Stripe integration with webhook verification and real-time ledger entries.',
    ],
    demo: 'https://skybanking.onrender.com',
    repo: 'https://github.com/shiv123-coder/skybanking',
    image: skybankingImg,
  },
  {
    id: 'coral-reef',
    title: 'Coral Reef Admin Portal',
    subtitle: 'Geospatial marine ecosystem health monitoring',
    description:
      'An administration portal for mapping coral reef health. Enables marine researchers to inspect environmental telemetry, track bleaching severity by coordinates, and record conservation interventions.',
    category: 'ai',
    categoryLabel: 'AI & Geospatial',
    status: 'live',
    statusBadge: 'Live',
    tech: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'REST APIs', 'Vercel'],
    highlights: [
      'Geospatial layer tracking bleaching progression and sea temperature trends.',
      'Role-based submission workflows with image verification.',
      'Time-series dashboard charting water acidity and biodiversity metrics.',
    ],
    demo: 'https://coral-reef-frontend.vercel.app/login',
    repo: 'https://github.com/shiv123-coder/coral-reef-health-mapping',
    image: coralReefImg,
  },
  {
    id: 'drivezone',
    title: 'DriveZone',
    subtitle: 'Automotive dealership ERP and inventory engine',
    description:
      'A dealership management platform for automotive showrooms featuring role-based staff access, vehicle inventory tracking, lead capture, and test-drive scheduling.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Java',
    status: 'live',
    statusBadge: 'Java',
    tech: ['Java', 'JSP', 'Servlets', 'Apache Tomcat', 'MySQL', 'Bootstrap 5'],
    highlights: [
      'Role separation for sales staff, mechanics, and dealership managers.',
      'Inventory state workflow covering bookings, sales, and service history.',
      'Parameterized SQL queries protecting client transactions and agreements.',
    ],
    demo: 'https://drivezone-project.onrender.com/',
    repo: 'https://github.com/shiv123-coder/DriveZone',
    image: drivezoneImg,
  },
  {
    id: 'midwaycafe',
    title: 'MidwayCafe',
    subtitle: 'Restaurant e-commerce and kitchen order system',
    description:
      'A restaurant ordering and fulfillment application structured in Laravel MVC, with dynamic Blade views, cart totals, and receipt persistence in PostgreSQL.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    status: 'live',
    statusBadge: 'Live',
    tech: ['PHP 8.2', 'Laravel 11', 'PostgreSQL', 'Tailwind CSS', 'Render'],
    highlights: [
      'Model-View-Controller architecture with server-rendered Blade templates.',
      'Session cart management calculating line items, taxes, and totals.',
      'Relational order logging and digital invoice generation.',
    ],
    demo: 'https://midwaycafe-restaurant-e-commerce-system.onrender.com/',
    repo: 'https://github.com/shiv123-coder/Restaurant_Ecommerce_System_Laravel',
    image: midwaycafeImg,
  },
];

const categoryTabs: { id: ProjectCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: projectsList.length },
  {
    id: 'ai',
    label: 'AI & Edge',
    count: projectsList.filter((p) => p.category === 'ai').length,
  },
  {
    id: 'fullstack',
    label: 'Full-Stack',
    count: projectsList.filter((p) => p.category === 'fullstack').length,
  },
  {
    id: 'enterprise',
    label: 'Enterprise Java',
    count: projectsList.filter((p) => p.category === 'enterprise').length,
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'all'
      ? projectsList
      : projectsList.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-background text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-ink mb-2">Selected work</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
              Projects and systems
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Edge AI inference tools, underwriting engines, and relational enterprise systems built
              from schema to deployment.
            </p>
          </div>

          <Link
            href="https://github.com/shiv123-coder"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 px-4 rounded-full text-xs font-medium bg-surface hover:bg-surface-raised text-foreground border border-border transition-colors duration-150 shrink-0 self-start md:self-auto"
          >
            <FaGithub className="w-4 h-4" />
            <span>GitHub repositories</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-10 pb-4 border-b border-border">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  'inline-flex h-8 items-center gap-2 px-3.5 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer',
                  isActive
                    ? 'bg-foreground text-background'
                    : 'bg-surface text-muted-foreground hover:text-foreground border border-border'
                )}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors duration-150"
            >
              <div className="relative h-60 sm:h-68 w-full overflow-hidden border-b border-border bg-card">
                {project.isOngoing ? (
                  <div className="h-full w-full p-6 flex flex-col justify-between bg-card">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        {project.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface text-warning border border-border">
                        <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                        <span>{project.statusBadge}</span>
                      </span>
                    </div>

                    <div className="my-auto">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-primary-ink mb-2">
                        <Cpu className="w-4 h-4" strokeWidth={1.5} />
                        <span>Offline SAR &amp; Edge Inference Runtime</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        {[
                          { label: 'Stage 01', name: 'SAR Despeckling' },
                          { label: 'Stage 02', name: 'InSAR Flood Map' },
                          { label: 'Stage 03', name: 'ONNX Edge Run' },
                        ].map((stage) => (
                          <div
                            key={stage.label}
                            className="p-3 rounded-xl bg-surface border border-border"
                          >
                            <div className="text-[11px] font-mono text-muted-foreground">
                              {stage.label}
                            </div>
                            <div className="text-xs font-medium text-foreground mt-1">
                              {stage.name}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-t border-border pt-3">
                      <span>PyTorch · ONNX · FFT</span>
                      <span>Local hardware target</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <Image
                      src={project.image!}
                      alt={project.title}
                      fill
                      placeholder="blur"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-background/90 border border-border text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-150 cursor-pointer shadow-sm"
                      title="Inspect project details"
                      aria-label={`Inspect ${project.title}`}
                    >
                      <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-primary-ink">
                    {project.categoryLabel}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {project.statusBadge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{project.subtitle}</p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="p-4 rounded-xl bg-card border border-border space-y-2 mb-5">
                  {project.highlights.map((hl, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground leading-snug"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-primary-ink shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto mb-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-card text-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {project.isOngoing ? (
                      <span className="text-xs font-medium text-muted-foreground">
                        In active development
                      </span>
                    ) : project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-150"
                      >
                        <span>Live demo</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    ) : null}

                    {project.caseStudy && (
                      <Link
                        href={project.caseStudy}
                        className="inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full text-xs font-medium bg-card hover:bg-surface-raised text-foreground border border-border transition-colors duration-150"
                      >
                        <span>Case study</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </Link>
                    )}
                  </div>

                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground bg-card hover:bg-surface-raised border border-border transition-colors duration-150"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 dark:bg-black/75 backdrop-blur-sm overflow-y-auto"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-2xl text-card-foreground my-auto"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            {selectedProject.image && (
              <div className="relative h-60 sm:h-72 w-full rounded-xl overflow-hidden border border-border mb-6 bg-surface">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover object-top"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3
                id="project-modal-title"
                className="text-2xl font-semibold text-foreground tracking-tight"
              >
                {selectedProject.title}
              </h3>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-surface text-muted-foreground border border-border">
                {selectedProject.statusBadge}
              </span>
            </div>
            <p className="text-sm text-primary-ink mb-4">{selectedProject.subtitle}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            <div className="p-4 rounded-xl bg-surface border border-border space-y-2 mb-6">
              <div className="text-xs font-medium text-foreground mb-1">System highlights</div>
              {selectedProject.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2
                    className="w-4 h-4 text-primary-ink shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-surface text-foreground border border-border"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 px-5 rounded-full text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-150"
                >
                  <span>Open live demo</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              )}
              {selectedProject.repo && (
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 px-5 rounded-full text-xs font-medium bg-surface hover:bg-surface-raised text-foreground border border-border transition-colors duration-150"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
