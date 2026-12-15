'use client';

import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  Search,
  User,
  Terminal,
  Code2,
  FileText,
  Mail,
  Trophy,
  Award,
  ExternalLink,
  Sun,
  Moon,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';
import { EASE_UNSLOP } from './MotionPrimitives';

const indexedProjects = [
  { name: 'LoanIQ — AI Loan Origination Platform', keywords: 'loaniq ocr mediapipe razorpay' },
  { name: 'SkyBanking — Cloud Java Banking Platform', keywords: 'skybanking java spring mysql' },
  { name: 'Vision Kirana — Edge Retail Analytics', keywords: 'vision kirana opencv yolo flutter' },
  { name: 'ANTARIKSH-OS — Aerospace Mission Platform', keywords: 'antariksh os aerospace nextjs' },
  { name: 'DriveZone — Car Rental Architecture', keywords: 'drivezone node express postgresql' },
  { name: 'MidwayCafe — Restaurant E-Commerce System', keywords: 'midwaycafe php laravel docker' },
  { name: 'Mukti Portal — Civic Service Portal', keywords: 'mukti portal vite supabase' },
  { name: 'TaskFlow — Full-Stack Task Workspace', keywords: 'taskflow mern jwt mongodb' },
  { name: 'TechPulse — RBAC E-Commerce Platform', keywords: 'techpulse mern rbac inventory' },
];

const indexedCredentials = [
  {
    name: 'IBM Enterprise AI — Credly Badge',
    url: 'https://www.credly.com/badges/84f6ec69-943c-4020-b78f-0471c8d20ea8',
  },
  {
    name: 'Google Cloud Generative AI — Hack2skill',
    url: 'https://certificate.hack2skill.com/verify/2025H2S06AID-I03051',
  },
  {
    name: 'Adobe India Hackathon — Unstop',
    url: 'https://unstop.com/certificate-preview/e7eb5837-0104-4715-901d-497dc978e871',
  },
  {
    name: 'Pluto Academy Internship Verification',
    url: 'https://plutoacademy.in/verify-certificates/',
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const handleOpen = () => setOpen(true);

    document.addEventListener('keydown', down);
    window.addEventListener('open-command-palette', handleOpen);
    return () => {
      document.removeEventListener('keydown', down);
      window.removeEventListener('open-command-palette', handleOpen);
    };
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_UNSLOP }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] bg-black/55 backdrop-blur-sm p-4"
        >
          <div className="fixed inset-0" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.22, ease: EASE_UNSLOP }}
            className="relative z-50 w-full max-w-xl"
          >
            <Command
              className="w-full overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl text-card-foreground"
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
              }}
            >
              <div className="flex items-center border-b border-border px-4" cmdk-input-wrapper="">
                <Search className="mr-3 h-4 w-4 shrink-0 text-primary-ink" strokeWidth={1.5} />
                <Command.Input
                  autoFocus
                  className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Search sections, projects, credentials, or actions..."
                />
              </div>

              <Command.List className="max-h-[380px] overflow-y-auto overflow-x-hidden p-2 space-y-1">
                <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                  No matching sections, projects, or actions
                </Command.Empty>

                <Command.Group
                  heading="Sections"
                  className="text-xs font-medium text-muted-foreground px-2 py-1"
                >
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#about'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <User className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>About</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#education'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <GraduationCap className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Education and coursework</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#skills'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Terminal className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Skills and technical stack</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#experience'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Award className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Experience and internships</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#showcase'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Trophy className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Milestones and honors</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#certifications'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <ShieldCheck className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Certifications and credentials</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#activity'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Activity className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>GitHub and LeetCode activity</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/blog'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <BookOpen className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Technical writing</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push('/#contact'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Mail className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Contact</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="Projects"
                  className="text-xs font-medium text-muted-foreground px-2 py-1 mt-1"
                >
                  {indexedProjects.map((project) => (
                    <Command.Item
                      key={project.name}
                      value={`${project.name} ${project.keywords}`}
                      onSelect={() => runCommand(() => router.push('/#projects'))}
                      className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                    >
                      <Code2 className="h-4 w-4 text-primary-ink shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{project.name}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Verified credentials"
                  className="text-xs font-medium text-muted-foreground px-2 py-1 mt-1"
                >
                  {indexedCredentials.map((cred) => (
                    <Command.Item
                      key={cred.name}
                      onSelect={() => runCommand(() => window.open(cred.url, '_blank'))}
                      className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                    >
                      <ShieldCheck className="h-4 w-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{cred.name}</span>
                      <ExternalLink
                        className="ml-auto h-3.5 w-3.5 text-muted-foreground shrink-0"
                        strokeWidth={1.5}
                      />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Actions"
                  className="text-xs font-medium text-muted-foreground px-2 py-1 mt-1"
                >
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => window.open('/Shivshankar_Mali_CSE_Resume_2027.pdf', '_blank'))
                    }
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <FileText className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>View resume PDF</span>
                    <ExternalLink
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => window.open('mailto:shivashankrmali7@gmail.com'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Mail className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Send email</span>
                    <ExternalLink
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => setTheme('light'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Sun className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Switch to light mode</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => setTheme('dark'))}
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <Moon className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Switch to dark mode</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="Profiles"
                  className="text-xs font-medium text-muted-foreground px-2 py-1 mt-1"
                >
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => window.open('https://github.com/shiv123-coder', '_blank'))
                    }
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <FaGithub className="h-4 w-4 text-muted-foreground" />
                    <span>GitHub</span>
                    <ExternalLink
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() =>
                        window.open('https://www.linkedin.com/in/shivshankar-mali-b46198314/', '_blank')
                      )
                    }
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <FaLinkedin className="h-4 w-4 text-muted-foreground" />
                    <span>LinkedIn</span>
                    <ExternalLink
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() =>
                        window.open('https://leetcode.com/u/shivshankar_Mali/', '_blank')
                      )
                    }
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <SiLeetcode className="h-4 w-4 text-muted-foreground" />
                    <span>LeetCode</span>
                    <ExternalLink
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() =>
                        window.open('https://www.codechef.com/users/shiv_core', '_blank')
                      )
                    }
                    className="flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-surface hover:bg-surface transition-colors duration-150"
                  >
                    <SiCodechef className="h-4 w-4 text-muted-foreground" />
                    <span>CodeChef</span>
                    <ExternalLink
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
