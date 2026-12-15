'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Maximize2,
  Cpu,
  Lock,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Link from 'next/link';
import Image, { type StaticImageData } from 'next/image';
import {
  AnimatedModal,
  AnimatedTabBar,
  EASE_UNSLOP,
  Reveal,
  type TabOption,
} from '@/components/shared/MotionPrimitives';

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
  architectureSpec?: {
    eyebrow: string;
    stages: { label: string; name: string }[];
    footerLeft: string;
    footerRight: string;
  };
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
    status: 'live',
    statusBadge: 'Live & active',
    tech: ['FastAPI', 'PyTorch', 'ONNX Runtime', 'FFT Analysis', 'Next.js', 'Docker'],
    highlights: [
      'Radar-guided cloud penetration and SAR despeckling pipeline for all-weather imaging.',
      'Local offline inference engine built for edge deployment during disaster outages.',
      'InSAR coherence flood displacement and spectral crop-stress analytics.',
    ],
    demo: 'https://antriksh-os.vercel.app/',
    repo: 'https://github.com/shiv123-coder/Antriksh-os',
    architectureSpec: {
      eyebrow: 'Offline SAR & Edge Inference Runtime',
      stages: [
        { label: 'Stage 01', name: 'SAR Despeckling' },
        { label: 'Stage 02', name: 'InSAR Flood Map' },
        { label: 'Stage 03', name: 'ONNX Edge Run' },
      ],
      footerLeft: 'PyTorch · ONNX · FFT',
      footerRight: 'Local hardware target',
    },
  },
  {
    id: 'loaniq',
    title: 'LoanIQ',
    subtitle: 'Automated AI loan origination pipeline',
    description:
      'A full-stack loan origination platform automating KYC verification and credit underwriting. Combines PAN card OCR extraction, MediaPipe biometric facial liveness checks, and deterministic rule-based risk scoring.',
    category: 'ai',
    categoryLabel: 'AI & Full-Stack',
    status: 'live',
    statusBadge: 'Hackathon finalist',
    tech: ['React 19', 'FastAPI', 'Node.js', 'OpenCV', 'MediaPipe', 'Razorpay'],
    highlights: [
      'PAN OCR field parsing paired with live MediaPipe facial liveness verification.',
      '3-attempt IP lockout guard and explainable 0–900 credit eligibility scoring.',
      'Automated PDF sanction letter generation with integrated Razorpay EMI links.',
    ],
    demo: 'https://loan-iq-ai.vercel.app',
    repo: 'https://github.com/shiv123-coder/LoanIQ-AI',
    caseStudy: '/blog/engineering-loaniq',
    image: loaniqImg,
  },
  {
    id: 'skybanking',
    title: 'SkyBanking',
    subtitle: 'Core banking system in Java 21',
    description:
      'A banking application implementing ACID-compliant relational transactions to prevent double-spending, secure peer-to-peer transfers, and multi-factor OTP validation with persistent audit logs.',
    category: 'enterprise',
    categoryLabel: 'Enterprise Java',
    status: 'live',
    statusBadge: 'Java 21',
    tech: ['Java 21', 'Jakarta Servlets', 'PostgreSQL', 'Stripe API', 'Docker', 'Tomcat'],
    highlights: [
      'Relational database transaction locks guaranteeing consistent account balances.',
      'Multi-factor OTP verification and encrypted session handling.',
      'Stripe integration with webhook verification and ledger reconciliation.',
    ],
    demo: 'https://skybanking.onrender.com',
    repo: 'https://github.com/shiv123-coder/skybanking',
    image: skybankingImg,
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
    repo: '',
    image: muktiImg,
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'MERN task management workspace with JWT auth',
    description:
      'Full-stack productivity and collaboration workspace engineered on the MERN stack. Implements stateless JWT sessions, salted bcrypt password hashing, and MongoDB Atlas indexed project filtering.',
    category: 'fullstack',
    categoryLabel: 'MERN Full-Stack',
    status: 'live',
    statusBadge: 'Live',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'bcrypt'],
    highlights: [
      'Stateless JWT authentication flow with bcrypt salted password verification.',
      'Indexed MongoDB Atlas schemas supporting fast priority and status filtering.',
      'Responsive kanban and list state synchronization over REST endpoints.',
    ],
    demo: 'https://task-flow-sage-ten.vercel.app',
    repo: 'https://github.com/shiv123-coder/TaskFlow',
    architectureSpec: {
      eyebrow: 'MERN Workspace & JWT Guard Pipeline',
      stages: [
        { label: 'Auth', name: 'JWT + bcrypt' },
        { label: 'API', name: 'Express REST' },
        { label: 'Store', name: 'MongoDB Atlas' },
      ],
      footerLeft: 'React · Node.js · Express',
      footerRight: 'Stateless session model',
    },
  },
  {
    id: 'techpulse',
    title: 'TechPulse',
    subtitle: 'Role-based hardware e-commerce platform',
    description:
      'Full-stack storefront and admin inventory console featuring middleware-enforced role-based access control, persistent cart state, and server-validated product catalog mutations.',
    category: 'fullstack',
    categoryLabel: 'MERN Full-Stack',
    status: 'live',
    statusBadge: 'Live',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'RBAC', 'Tailwind CSS'],
    highlights: [
      'Route-level RBAC middleware isolating customer checkout from admin catalog controls.',
      'Server-side inventory stock checks and order state transition guards.',
      'Clean responsive catalog search, specification filtering, and cart persistence.',
    ],
    demo: 'https://techpulse-store-mali.vercel.app',
    repo: 'https://github.com/shiv123-coder/TechPulse',
    architectureSpec: {
      eyebrow: 'RBAC Commerce & Inventory Engine',
      stages: [
        { label: 'Guard', name: 'RBAC Middleware' },
        { label: 'Cart', name: 'Order Validate' },
        { label: 'Admin', name: 'Inventory Sync' },
      ],
      footerLeft: 'React · Express · MongoDB',
      footerRight: 'Role-isolated REST API',
    },
  },
  {
    id: 'midwaycafe',
    title: 'MidwayCafe',
    subtitle: 'Restaurant e-commerce and kitchen order system',
    description:
      'A restaurant ordering and fulfillment application structured in Laravel MVC, with dynamic Blade views, session cart totals, Dockerized runtime, and invoice persistence in PostgreSQL.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    status: 'live',
    statusBadge: 'Laravel & Docker',
    tech: ['PHP 8.2', 'Laravel 11', 'Blade', 'PostgreSQL', 'Docker', 'Render'],
    highlights: [
      'Model-View-Controller architecture with server-rendered Blade templates.',
      'Session cart management calculating line items, taxes, and order totals.',
      'Containerized Docker configuration wired to PostgreSQL invoice logging.',
    ],
    demo: 'https://midwaycafe-restaurant-e-commerce-system.onrender.com/',
    repo: 'https://github.com/shiv123-coder/MidwayCafe-Restaurant-E-Commerce-System',
    image: midwaycafeImg,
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
    repo: 'https://github.com/shiv123-coder/DriveZone-Project',
    image: drivezoneImg,
  },
];

const categoryTabs: TabOption<ProjectCategory>[] = [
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

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-background text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-ink mb-2">Selected work</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
              Projects and systems
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Edge AI inference tools, underwriting engines, and full-stack web systems built from
              relational schema design to live deployment.
            </p>
          </div>

          <Link
            href="https://github.com/shiv123-coder"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 px-4 rounded-full text-xs font-medium bg-surface hover:bg-surface-raised text-foreground border border-border-strong transition-colors duration-150 shrink-0 self-start md:self-auto"
          >
            <FaGithub className="w-4 h-4" />
            <span>GitHub repositories</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
          </Link>
        </Reveal>

        <div className="mb-10 pb-4 border-b border-border flex items-center justify-between flex-wrap gap-4">
          <AnimatedTabBar
            tabs={categoryTabs}
            activeId={activeCategory}
            onChange={setActiveCategory}
            layoutId="projects-filter-tab"
          />
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            Showing {filteredProjects.length} of {projectsList.length} systems
          </span>
        </div>

        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_UNSLOP }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors duration-150"
            >
              <div className="relative h-60 sm:h-68 w-full overflow-hidden border-b border-border bg-surface-raised/60 p-2">
                {project.architectureSpec ? (
                  <div className="relative h-full w-full p-5 rounded-xl border border-border bg-[#12110f] text-[#efe9de] flex flex-col justify-between overflow-hidden">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#aaa398]">
                        {project.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#1c1a18] text-[#fbbf24] border border-white/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
                        <span>{project.statusBadge}</span>
                      </span>
                    </div>

                    <div className="my-auto">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#fbbf24] mb-2.5">
                        {project.id === 'antariksh-os' ? (
                          <Cpu className="w-4 h-4" strokeWidth={1.5} />
                        ) : project.id === 'techpulse' ? (
                          <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                        ) : (
                          <Layers className="w-4 h-4" strokeWidth={1.5} />
                        )}
                        <span>{project.architectureSpec.eyebrow}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {project.architectureSpec.stages.map((stage) => (
                          <div
                            key={stage.label}
                            className="p-3 rounded-xl bg-[#1c1a18] border border-white/10"
                          >
                            <div className="text-[11px] font-mono text-[#8a847a]">
                              {stage.label}
                            </div>
                            <div className="text-xs font-medium text-[#efe9de] mt-1">
                              {stage.name}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[#8a847a] border-t border-white/10 pt-3">
                      <span>{project.architectureSpec.footerLeft}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-[#fbbf24] hover:underline cursor-pointer"
                      >
                        <Maximize2 className="w-3 h-3" strokeWidth={1.5} />
                        <span>Inspect</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-full w-full rounded-xl overflow-hidden border border-border bg-card">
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
                      className="absolute bottom-2.5 right-2.5 inline-flex h-8 items-center gap-1.5 px-2.5 rounded-lg bg-[#12110f]/85 hover:bg-[#12110f] border border-white/15 text-[#efe9de] text-xs font-medium backdrop-blur-sm opacity-90 sm:opacity-80 sm:group-hover:opacity-100 transition-opacity duration-150 cursor-pointer shadow-sm"
                      title="Inspect project details"
                      aria-label={`Inspect ${project.title}`}
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#fbbf24]" strokeWidth={1.5} />
                      <span>Inspect</span>
                    </button>
                  </div>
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
                  <div className="flex items-center gap-2 flex-wrap">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-150"
                      >
                        <span>Live demo</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    )}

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

                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground bg-card hover:bg-surface-raised border border-border transition-colors duration-150"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  ) : (
                    <span className="inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full text-xs font-mono text-muted-foreground bg-card border border-border">
                      <Lock className="w-3 h-3" strokeWidth={1.5} />
                      <span>Private repository</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <AnimatedModal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={selectedProject?.subtitle}
        badge={
          selectedProject ? (
            <span className="text-xs font-medium text-primary-ink">
              {selectedProject.categoryLabel} · {selectedProject.statusBadge}
            </span>
          ) : undefined
        }
        maxWidthClass="max-w-3xl"
        footer={
          selectedProject && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 px-5 rounded-full text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-150"
                  >
                    <span>Open live demo</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                )}
                {selectedProject.repo ? (
                  <a
                    href={selectedProject.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 px-5 rounded-full text-xs font-medium bg-card hover:bg-surface-raised text-foreground border border-border transition-colors duration-150"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>GitHub repository</span>
                  </a>
                ) : (
                  <span className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-mono bg-card text-muted-foreground border border-border">
                    <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Private repository</span>
                  </span>
                )}
              </div>

              {selectedProject.caseStudy && (
                <Link
                  href={selectedProject.caseStudy}
                  className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-medium text-primary-ink hover:underline"
                >
                  <span>Read case study</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              )}
            </div>
          )
        }
      >
        {selectedProject && (
          <div className="p-6 space-y-6">
            {selectedProject.image ? (
              <div className="relative h-60 sm:h-72 w-full rounded-xl overflow-hidden border border-border bg-surface">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover object-top"
                />
              </div>
            ) : selectedProject.architectureSpec ? (
              <div className="p-5 rounded-xl bg-[#12110f] text-[#efe9de] border border-border-strong space-y-4">
                <div className="text-xs font-mono text-[#fbbf24]">
                  {selectedProject.architectureSpec.eyebrow}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedProject.architectureSpec.stages.map((stage) => (
                    <div
                      key={stage.label}
                      className="p-3.5 rounded-xl bg-[#1c1a18] border border-white/10"
                    >
                      <div className="text-[11px] font-mono text-[#8a847a]">{stage.label}</div>
                      <div className="text-sm font-medium text-[#efe9de] mt-1">{stage.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <p className="text-sm text-muted-foreground leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="p-4 rounded-xl bg-surface border border-border space-y-2">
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

            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-surface text-foreground border border-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </AnimatedModal>
    </section>
  );
}
