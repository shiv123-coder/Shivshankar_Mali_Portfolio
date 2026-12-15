'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIn, ChevronLeft, ChevronRight, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedModal, EASE_UNSLOP, Reveal } from '@/components/shared/MotionPrimitives';

export interface MilestoneItem {
  id: string;
  milestoneNum: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: string;
  date: string;
  location: string;
  isDocument?: boolean;
}

export const milestoneItems: MilestoneItem[] = [
  {
    id: 'cash-prize',
    milestoneNum: '01',
    title: 'BSIOTR 2nd Topper & ₹15,000 Cash Prize',
    subtitle: 'Institutional academic merit award',
    description:
      "Awarded a ₹15,000 cash prize and 2nd College Topper trophy on stage at the JSPM's BSIOTR Annual Gathering for Computer Engineering academic standing.",
    image: '/milestones/bsiotr-2nd-topper-cash-prize.jpg',
    category: 'Academic merit',
    date: 'Annual Gathering',
    location: "JSPM's BSIOTR, Pune",
  },
  {
    id: 'stage-ceremony',
    milestoneNum: '02',
    title: 'Stage Felicitation — College 2nd Topper',
    subtitle: 'Presented by academic leadership',
    description:
      'On-stage felicitation by institute directors and department faculty recognizing a sustained 9.53 CGPA across technical coursework.',
    image: '/milestones/academic-topper-stage-ceremony.jpg',
    category: 'Felicitation',
    date: 'Academic Honors',
    location: 'Main Auditorium, Pune',
  },
  {
    id: 'tenzorx-hackathon',
    milestoneNum: '03',
    title: 'TenZorX AI Hackathon — Team CodeStorm',
    subtitle: 'National AI underwriting showcase',
    description:
      'Team CodeStorm presenting LoanIQ, an automated loan origination pipeline with PAN OCR, MediaPipe biometric liveness checks, and explainable risk scoring.',
    image: '/milestones/tenzorx-hackathon-team.jpg',
    category: 'Hackathon',
    date: '2026',
    location: 'National Hackathon Stage',
  },
  {
    id: 'fe-trophy',
    milestoneNum: '04',
    title: '2nd Topper Gold Trophy — BSIOTR',
    subtitle: 'First-year academic distinction',
    description:
      'Official BSIOTR Academic 2nd Topper Trophy awarded for overall engineering cohort standing.',
    image: '/milestones/fe-2nd-topper-trophy.jpg',
    category: 'Trophy',
    date: 'B.E. Computer Engineering',
    location: "JSPM's BSIOTR, Pune",
  },
  {
    id: 'hsc-topper-merit',
    milestoneNum: '05',
    title: 'HSC Class XII 2nd College Topper',
    subtitle: 'Jogeshwari Mata Jr. College merit',
    description:
      'Recognized as 2nd College Topper in Higher Secondary Science (65.50% aggregate) alongside a 92.90 percentile score in MHT-CET.',
    image: '/milestones/hsc-2nd-topper-merit.jpg',
    category: 'State board',
    date: 'Class XII Science',
    location: 'Maharashtra, India',
  },
  {
    id: 'hsc-prize',
    milestoneNum: '06',
    title: 'Class XII Academic Merit Prize',
    subtitle: 'Pre-engineering recognition',
    description: 'Merit award for scores across Mathematics, Physics, and Chemistry in Class XII.',
    image: '/milestones/hsc-topper-prize.jpg',
    category: 'Academic award',
    date: 'Class XII',
    location: 'Jogeshwari Mata Jr. College',
  },
  {
    id: 'fe-10-cgpa',
    milestoneNum: '07',
    title: 'Perfect 10 SGPA — First Year Engineering',
    subtitle: 'Savitribai Phule Pune University (SPPU)',
    description:
      'Official SPPU university grade report showing a 10.00 SGPA across engineering mathematics and C programming.',
    image: '/milestones/fe-10-cgpa-marksheet.jpg',
    category: 'University record',
    date: 'First Year',
    location: 'SPPU Pune',
    isDocument: true,
  },
  {
    id: 'rashtrabhasha-award',
    milestoneNum: '08',
    title: 'Maharashtra Rashtrabhasha Sabha, Pune',
    subtitle: 'Rashtrabhasha Prathmik — First Division',
    description:
      'Awarded First Division certificate (Exam No. 3830, Feb 2017) by Maharashtra Rashtrabhasha Sabha, Pune.',
    image: '/milestones/maharashtra-rajya-sabha-award.jpg',
    category: 'State certificate',
    date: 'Feb 2017',
    location: 'Pimpri Sandas, Pune',
    isDocument: true,
  },
];

export default function VisualShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneItem | null>(null);
  const total = milestoneItems.length;
  const active = milestoneItems[activeIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedMilestone) return;
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMilestone, total]);

  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="showcase"
      className="relative py-20 md:py-28 bg-background text-foreground border-t border-border"
    >
      <div id="achievements" className="absolute -top-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-ink mb-2">Milestones</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
              Awards and stage highlights
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Academic honors, hackathon presentations, and official university transcripts.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono text-muted-foreground tabular-nums mr-2">
              {active.milestoneNum} / 0{total}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous milestone"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface hover:bg-surface-raised text-foreground transition-colors duration-150 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next milestone"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface hover:bg-surface-raised text-foreground transition-colors duration-150 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </Reveal>

        <Reveal className="rounded-2xl border border-border bg-surface overflow-hidden mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setSelectedMilestone(active)}
              className={cn(
                'group relative lg:col-span-7 aspect-[16/10] w-full overflow-hidden cursor-pointer text-left',
                active.isDocument ? 'bg-surface-raised p-4' : 'bg-card'
              )}
              aria-label={`Expand ${active.title}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_UNSLOP }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={cn(
                      'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]',
                      active.isDocument ? 'object-contain' : 'object-cover object-center'
                    )}
                  />
                </motion.div>
              </AnimatePresence>

              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 border border-border text-xs font-medium text-foreground shadow-sm">
                <ZoomIn className="w-3.5 h-3.5 text-primary-ink" strokeWidth={1.5} />
                <span>Expand photo</span>
              </span>
            </button>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EASE_UNSLOP }}
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-primary-ink mb-3">
                    <span>{active.category}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="font-mono text-muted-foreground tabular-nums">
                      Milestone {active.milestoneNum}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-foreground tracking-tight mb-2">
                    {active.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-5">{active.subtitle}</p>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{active.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{active.location}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMilestone(active)}
                  className="inline-flex h-9 items-center gap-1.5 px-4 rounded-full text-xs font-medium bg-card hover:bg-surface-raised border border-border-strong text-foreground transition-colors duration-150 cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-primary-ink" strokeWidth={1.5} />
                  <span>Full resolution</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {milestoneItems.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'group text-left rounded-xl overflow-hidden border transition-colors duration-150 cursor-pointer bg-surface',
                  isSelected
                    ? 'border-primary ring-2 ring-primary/25'
                    : 'border-border hover:border-border-strong opacity-80 hover:opacity-100'
                )}
              >
                <div className="relative aspect-[4/3] w-full bg-card">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 150px"
                    className={cn(item.isDocument ? 'object-contain p-1' : 'object-cover')}
                  />
                </div>
                <div className="p-2">
                  <div className="text-[11px] font-mono text-muted-foreground tabular-nums">
                    {item.milestoneNum}
                  </div>
                  <div className="text-xs font-medium text-foreground truncate">
                    {item.category}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatedModal
        open={Boolean(selectedMilestone)}
        onClose={() => setSelectedMilestone(null)}
        title={selectedMilestone?.title ?? ''}
        subtitle={
          selectedMilestone
            ? `${selectedMilestone.date} · ${selectedMilestone.location}`
            : undefined
        }
        badge={
          selectedMilestone ? (
            <span className="text-xs font-medium text-primary-ink">
              {selectedMilestone.category} · Milestone {selectedMilestone.milestoneNum}
            </span>
          ) : undefined
        }
        maxWidthClass="max-w-4xl"
        footer={
          selectedMilestone && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {selectedMilestone.description}
              </p>

              <a
                href={selectedMilestone.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 px-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-xs transition-colors duration-150 shrink-0 self-start sm:self-auto"
              >
                <span>Open original</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          )
        }
      >
        {selectedMilestone && (
          <div className="bg-surface p-4 sm:p-6 flex items-center justify-center">
            <div className="relative w-full h-[52vh]">
              <Image
                src={selectedMilestone.image}
                alt={selectedMilestone.title}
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
