'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, FileDown, Terminal, UserCheck } from 'lucide-react';
import RecruiterSnapshotModal from '@/components/shared/RecruiterSnapshotModal';
import { EASE_UNSLOP } from '@/components/shared/MotionPrimitives';

const keyMetrics = [
  { label: 'CGPA (2nd Topper · SPPU)', value: '9.53' },
  { label: 'TCS CodeVita S13 Global', value: 'Rank 2143' },
  { label: 'LeetCode & CodeChef', value: '302+ Solved' },
];

type ConsoleTab = 'whoami' | 'stack' | 'telemetry';

const consoleTabs: { id: ConsoleTab; label: string; command: string }[] = [
  { id: 'whoami', label: 'whoami', command: 'cat profile.json' },
  { id: 'stack', label: 'stack.cfg', command: './stack --layers' },
  { id: 'telemetry', label: 'telemetry.sh', command: './status --verified' },
];

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ConsoleTab>('whoami');

  const triggerPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <>
      <section className="bg-background text-foreground pt-24 pb-16 sm:pt-30 sm:pb-24 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, ease: EASE_UNSLOP }}
              className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-muted-foreground mb-5">
                <span className="w-2 h-2 rounded-full bg-positive shrink-0" />
                <span>Open for internships and 2027 full-time SDE roles · Pune</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground mb-5">
                Shivshankar D. Mali
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl mb-8">
                Computer Engineering undergraduate building edge AI pipelines, Java backend
                services, and resilient Next.js full-stack applications.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <Link
                  href="/#contact"
                  className="inline-flex h-11 items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 rounded-full text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex h-11 items-center gap-2 bg-surface hover:bg-surface-raised border border-border-strong text-foreground font-medium px-5 rounded-full text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <UserCheck className="w-4 h-4 text-primary-ink" strokeWidth={1.5} />
                  <span>Recruiter snapshot</span>
                </button>

                <a
                  href="/Shivshankar_Mali_CSE_Resume_2027.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 px-5 rounded-full border border-border bg-card hover:bg-surface-raised text-sm font-medium text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FileDown className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Resume PDF</span>
                </a>
              </div>

              <div className="w-full pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-6">
                {keyMetrics.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.14 + idx * 0.06, ease: EASE_UNSLOP }}
                  >
                    <div className="text-xl sm:text-2xl font-semibold text-foreground tabular-nums tracking-tight">
                      {item.value}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {item.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Terminal-First Developer Hero Console paired with matted portrait */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_UNSLOP }}
              className="lg:col-span-5 order-1 lg:order-2"
            >
              <div className="rounded-2xl bg-[#12110f] text-[#efe9de] border border-border-strong shadow-xl overflow-hidden">
                {/* Console Window Chrome */}
                <div className="px-4 py-3 bg-[#1c1a18] border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#ef4444]/80 shrink-0" />
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#f59e0b]/85 shrink-0" />
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#34d399]/80 shrink-0" />
                    <span className="ml-2 text-xs font-mono text-[#aaa398] truncate">
                      shiv@pune:~ — zsh
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={triggerPalette}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#262421] hover:bg-[#322f2b] border border-white/10 text-[11px] font-mono text-[#aaa398] hover:text-[#efe9de] transition-colors duration-150 cursor-pointer shrink-0"
                    title="Open command palette"
                  >
                    <Terminal className="w-3 h-3 text-[#f59e0b]" strokeWidth={1.5} />
                    <span>⌘K</span>
                  </button>
                </div>

                {/* Warm Matted Identity Strip */}
                <div className="px-5 py-4 border-b border-white/10 bg-[#161513] flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#f59e0b]/35 bg-[#1c1a18] p-0.5 shrink-0">
                    <div className="relative w-full h-full rounded-[13px] overflow-hidden bg-[#262421]">
                      <Image
                        src="https://github.com/shiv123-coder.png"
                        alt="Portrait of Shivshankar D. Mali"
                        fill
                        preload
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#efe9de] truncate">
                        shiv123-coder
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#f59e0b]/15 text-[#fbbf24] text-[11px] font-mono shrink-0">
                        B.E. &apos;27
                      </span>
                    </div>
                    <p className="text-xs text-[#aaa398] mt-1 truncate">
                      JSPM&apos;s BSIOTR · AI Systems &amp; Java Backend
                    </p>
                    <p className="text-[11px] font-mono text-[#8a847a] mt-0.5 truncate">
                      FY 10.0 · SY 9.32 · TY 9.29 SGPA
                    </p>
                  </div>
                </div>

                {/* Interactive Mode Selector */}
                <div
                  role="tablist"
                  aria-label="Developer profile console tabs"
                  className="px-4 pt-2 border-b border-white/10 bg-[#181614] flex items-center gap-4 overflow-x-auto"
                >
                  {consoleTabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative pb-2.5 pt-1 text-xs font-mono whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                          isActive ? 'text-[#fbbf24]' : 'text-[#8a847a] hover:text-[#efe9de]'
                        }`}
                      >
                        {tab.label}
                        {isActive && (
                          <motion.span
                            layoutId="hero-console-underline"
                            transition={{ duration: 0.24, ease: EASE_UNSLOP }}
                            className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#f59e0b]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Animated Console Output */}
                <div className="p-5 font-mono text-xs leading-relaxed min-h-[238px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_UNSLOP }}
                      className="space-y-3"
                    >
                      <div className="text-[#aaa398] flex items-center gap-1.5">
                        <span className="text-[#f59e0b]">$</span>
                        <span>{consoleTabs.find((t) => t.id === activeTab)?.command}</span>
                      </div>

                      {activeTab === 'whoami' && (
                        <div className="space-y-1.5 text-[12px]">
                          <div>
                            <span className="text-[#8a847a]">role:</span>{' '}
                            <span className="text-[#efe9de]">&quot;SDE &amp; AI Systems Engineer&quot;</span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">internships:</span>{' '}
                            <span className="text-[#fbbf24]">
                              [&quot;Pluto Academy&quot;, &quot;AICTE Oasis&quot;, &quot;Talent Battle&quot;]
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">tcs_nqt:</span>{' '}
                            <span className="text-[#34d399]">
                              &quot;IT Foundation 68.82% · Java 62.64%&quot;
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">contest_peak:</span>{' '}
                            <span className="text-[#efe9de]">
                              &quot;CodeVita S13 Rank 2,143 · Top 15 IEEE&quot;
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">location:</span>{' '}
                            <span className="text-[#aaa398]">&quot;Pune, Maharashtra (Open to relocate)&quot;</span>
                          </div>
                        </div>
                      )}

                      {activeTab === 'stack' && (
                        <div className="space-y-1.5 text-[12px]">
                          <div>
                            <span className="text-[#8a847a]">backend:</span>{' '}
                            <span className="text-[#fbbf24]">
                              Java 17 · Spring Boot · Node.js · Laravel
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">frontend:</span>{' '}
                            <span className="text-[#efe9de]">
                              Next.js 16 · React 19 · TypeScript · Tailwind
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">edge_ai:</span>{' '}
                            <span className="text-[#34d399]">
                              OpenCV · MediaPipe · YOLOv8 · TFLite
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">storage:</span>{' '}
                            <span className="text-[#efe9de]">
                              PostgreSQL · MySQL 8 · MongoDB Atlas · Docker
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8a847a]">security:</span>{' '}
                            <span className="text-[#aaa398]">
                              JWT · bcrypt · RBAC · AES-256-CBC
                            </span>
                          </div>
                        </div>
                      )}

                      {activeTab === 'telemetry' && (
                        <div className="space-y-2 text-[12px]">
                          <div className="flex items-center justify-between text-[#efe9de]">
                            <span className="text-[#8a847a]">leetcode_ac</span>
                            <span className="text-[#34d399] tabular-nums">302 solved · 109d streak</span>
                          </div>
                          <div className="flex items-center justify-between text-[#efe9de]">
                            <span className="text-[#8a847a]">featured_builds</span>
                            <span className="text-[#fbbf24] tabular-nums">8 deployed systems</span>
                          </div>
                          <div className="flex items-center justify-between text-[#efe9de]">
                            <span className="text-[#8a847a]">verified_creds</span>
                            <span className="text-[#efe9de] tabular-nums">Credly · Unstop · Hack2skill</span>
                          </div>
                          <div className="pt-1 flex items-center gap-3">
                            <Link
                              href="/#projects"
                              className="text-[#fbbf24] hover:underline underline-offset-4"
                            >
                              → View projects
                            </Link>
                            <Link
                              href="/#activity"
                              className="text-[#aaa398] hover:text-[#efe9de] hover:underline underline-offset-4"
                            >
                              → Activity feed
                            </Link>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#8a847a]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="text-[#f59e0b]">shiv@pune:~$</span>
                      <span className="inline-block w-2 h-3.5 bg-[#f59e0b] terminal-caret" />
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="text-[#aaa398] hover:text-[#fbbf24] transition-colors duration-150 cursor-pointer"
                    >
                      Quick brief →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <RecruiterSnapshotModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
