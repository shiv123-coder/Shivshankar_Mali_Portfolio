'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, FileDown, UserCheck } from 'lucide-react';
import RecruiterSnapshotModal from '@/components/shared/RecruiterSnapshotModal';

const keyMetrics = [
  { label: 'CGPA (2nd Topper)', value: '9.53' },
  { label: 'TCS CodeVita S13', value: 'Rank 2143' },
  { label: 'LeetCode & CodeChef', value: '300+ Solved' },
];

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="bg-background text-foreground pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground mb-5">
                <span className="w-2 h-2 rounded-full bg-positive shrink-0" />
                <span>Open for internships and full-time roles · Pune</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground mb-5">
                Shivshankar D. Mali
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl mb-8">
                Computer Engineering undergraduate building edge AI pipelines, Java backend
                services, and Next.js web applications.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <Link
                  href="/#contact"
                  className="inline-flex h-11 items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 rounded-full text-sm transition-colors duration-150 active:scale-[0.98]"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex h-11 items-center gap-2 bg-surface hover:bg-surface-raised border border-border text-foreground font-medium px-5 rounded-full text-sm transition-colors duration-150 cursor-pointer active:scale-[0.98]"
                >
                  <UserCheck className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Recruiter snapshot</span>
                </button>

                <a
                  href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 px-3 text-sm font-medium text-primary-ink hover:underline"
                >
                  <FileDown className="w-4 h-4" strokeWidth={1.5} />
                  <span>Resume PDF</span>
                </a>
              </div>

              <div className="w-full pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-6">
                {keyMetrics.map((item) => (
                  <div key={item.label}>
                    <div className="text-xl sm:text-2xl font-semibold text-foreground tabular-nums tracking-tight">
                      {item.value}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative w-full max-w-[360px] aspect-square rounded-[24px] overflow-hidden border border-border bg-surface shadow-sm">
                <Image
                  src="https://github.com/shiv123-coder.png"
                  alt="Portrait of Shivshankar D. Mali"
                  fill
                  preload
                  sizes="(max-width: 1024px) 360px, 400px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecruiterSnapshotModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
