import { Suspense } from 'react';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Education from '@/components/sections/Education';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import VisualShowcase from '@/components/sections/VisualShowcase';
import CertificationsShowcase from '@/components/sections/CertificationsShowcase';
import GithubDashboard from '@/components/sections/GithubDashboard';
import Contact from '@/components/sections/Contact';

function ActivityFallback() {
  return (
    <section
      id="activity"
      className="py-20 md:py-28 bg-background text-foreground border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-64 rounded-2xl border border-border bg-surface" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <VisualShowcase />
      <CertificationsShowcase />
      <Suspense fallback={<ActivityFallback />}>
        <GithubDashboard />
      </Suspense>
      <Contact />
    </main>
  );
}
