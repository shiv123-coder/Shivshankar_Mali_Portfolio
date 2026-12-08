'use client';

import { useEffect } from 'react';
import { X, CheckCircle2, FileDown } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

interface RecruiterSnapshotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const metrics = [
  { value: '9.53', label: 'CGPA (2nd Topper)' },
  { value: '2143', label: 'TCS CodeVita Rank' },
  { value: '300+', label: 'DSA Problems Solved' },
  { value: '92.90%', label: 'MHT-CET Percentile' },
];

const expertise = [
  'Java 21',
  'React 19',
  'Next.js',
  'FastAPI',
  'Node.js',
  'PostgreSQL',
  'PyTorch',
  'ONNX',
  'Docker',
  'REST APIs',
];

const highlights = [
  "B.E. Computer Engineering at JSPM's BSIOTR, Pune (2023–2027), 2nd College Topper with 9.53 CGPA.",
  'HSC 2nd College Topper at Jogeshwari Mata Jr. College with 92.90 percentile in MHT-CET.',
  'Global Rank 2143 in TCS CodeVita Season 13 and 300+ algorithmic problems solved across LeetCode and CodeChef.',
  'Architecting ANTARIKSH-OS, an edge-native platform for satellite earth observation and disaster response.',
  'Built LoanIQ, an AI loan underwriting system using PAN OCR, facial liveness checks, and explainable risk scoring.',
];

export default function RecruiterSnapshotModal({ isOpen, onClose }: RecruiterSnapshotModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/45 dark:bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recruiter-snapshot-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-2xl text-card-foreground my-8"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-border mb-6">
          <div>
            <p className="text-xs font-medium text-primary-ink mb-1">Candidate summary</p>
            <h3
              id="recruiter-snapshot-title"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground"
            >
              Shivshankar D. Mali
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              Software Engineer · AI Systems & Full-Stack · Class of 2027
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {metrics.map((m) => (
            <div key={m.label} className="p-4 rounded-xl bg-surface border border-border">
              <div className="text-xl font-semibold text-foreground tabular-nums">{m.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <div className="text-xs font-medium text-muted-foreground mb-2">Core stack</div>
          <div className="flex flex-wrap gap-1.5">
            {expertise.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface text-foreground border border-border"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-surface border border-border space-y-2.5 mb-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-primary-ink shrink-0 mt-1" strokeWidth={1.5} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 inline-flex h-11 items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-5 rounded-full text-sm transition-colors duration-150"
          >
            <FileDown className="w-4 h-4" strokeWidth={1.5} />
            <span>Download resume</span>
          </a>

          <a
            href="https://www.linkedin.com/in/shivshankar-mali-b46198314/"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 bg-surface hover:bg-surface-raised text-foreground border border-border px-5 rounded-full text-sm font-medium transition-colors duration-150"
          >
            <FaLinkedin className="w-4 h-4 text-muted-foreground" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/shiv123-coder"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 bg-surface hover:bg-surface-raised text-foreground border border-border px-5 rounded-full text-sm font-medium transition-colors duration-150"
          >
            <FaGithub className="w-4 h-4 text-muted-foreground" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
