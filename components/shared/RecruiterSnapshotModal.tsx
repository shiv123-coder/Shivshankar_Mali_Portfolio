'use client';

import { CheckCircle2, FileDown } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { AnimatedModal } from '@/components/shared/MotionPrimitives';

interface RecruiterSnapshotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const metrics = [
  { value: '9.53', label: 'CGPA (2nd Topper)' },
  { value: '2143', label: 'TCS CodeVita Rank' },
  { value: '302+', label: 'DSA Problems Solved' },
  { value: '92.90%', label: 'MHT-CET Percentile' },
];

const expertise = [
  'Java 17/21',
  'Spring Boot',
  'React 19',
  'Next.js 16',
  'Node.js',
  'Laravel',
  'PostgreSQL',
  'PyTorch',
  'ONNX',
  'Docker',
];

const highlights = [
  "B.E. Computer Engineering at JSPM's BSIOTR, Pune (2023–2027), 2nd College Topper with 9.53 CGPA (FY 10.0, SY 9.32, TY 9.29).",
  'Internships at Pluto Academy (MERN Stack), AICTE Oasis Infobyte (Java Star Performer), and Talent Battle (Java & DSA).',
  'Global Rank 2143 in TCS CodeVita Season 13, 302+ solved algorithmic problems, and TCS iON NQT-IT (68.82% IT / 62.64% Java).',
  'Architecting ANTARIKSH-OS for edge earth observation and LoanIQ combining PAN OCR, MediaPipe facial liveness, and Razorpay flows.',
  'Built SkyBanking, Vision Kirana, MidwayCafe (Laravel), DriveZone, Mukti Portal, TaskFlow, and TechPulse.',
];

export default function RecruiterSnapshotModal({ isOpen, onClose }: RecruiterSnapshotModalProps) {
  return (
    <AnimatedModal
      open={isOpen}
      onClose={onClose}
      title="Shivshankar D. Mali"
      subtitle="Software Engineer · AI Systems & Full-Stack · Class of 2027"
      badge={<span className="text-xs font-medium text-primary-ink">Candidate summary</span>}
      maxWidthClass="max-w-2xl"
      footer={
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 inline-flex h-10 items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-5 rounded-full text-sm transition-colors duration-150"
          >
            <FileDown className="w-4 h-4" strokeWidth={1.5} />
            <span>Download resume</span>
          </a>

          <a
            href="https://www.linkedin.com/in/shivshankar-mali-b46198314/"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 bg-card hover:bg-surface-raised text-foreground border border-border px-5 rounded-full text-sm font-medium transition-colors duration-150"
          >
            <FaLinkedin className="w-4 h-4 text-muted-foreground" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/shiv123-coder"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 bg-card hover:bg-surface-raised text-foreground border border-border px-5 rounded-full text-sm font-medium transition-colors duration-150"
          >
            <FaGithub className="w-4 h-4 text-muted-foreground" />
            <span>GitHub</span>
          </a>
        </div>
      }
    >
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="p-4 rounded-xl bg-surface border border-border">
              <div className="text-xl font-semibold text-foreground tabular-nums">{m.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div>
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

        <div className="p-4 rounded-xl bg-surface border border-border space-y-2.5">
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
      </div>
    </AnimatedModal>
  );
}
