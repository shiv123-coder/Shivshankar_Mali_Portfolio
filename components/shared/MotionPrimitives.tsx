'use client';

import { useEffect, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Shared deceleration curve across the portfolio for crisp, restrained motion.
 */
export const EASE_UNSLOP = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
} as const;

/**
 * Hairline reading/scroll progress bar anchored at the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-primary z-50 pointer-events-none"
    />
  );
}

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

/**
 * Subtle GPU-composited viewport reveal wrapper.
 */
export function Reveal({
  children,
  delay = 0,
  y = 12,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.42, delay, ease: EASE_UNSLOP }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerListProps {
  children: ReactNode;
  className?: string;
}

export function StaggerList({ children, className }: StaggerListProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: EASE_UNSLOP },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

interface AnimatedTabBarProps<T extends string> {
  tabs: readonly TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  className?: string;
}

/**
 * Segmented control with a shared layoutId active pill across tabs.
 */
export function AnimatedTabBar<T extends string>({
  tabs,
  activeId,
  onChange,
  layoutId,
  className = '',
}: AnimatedTabBarProps<T>) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-border ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isActive
                ? 'text-background'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.26, ease: EASE_UNSLOP }}
                className="absolute inset-0 rounded-lg bg-foreground shadow-sm"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {tab.icon && (() => {
                const Icon = tab.icon;
                return <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />;
              })()}
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-background/75' : 'text-muted-foreground'
                  }`}
                >
                  ({tab.count})
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface AnimatedModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  maxWidthClass?: string;
  headerActions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Viewport-bounded accessible dialog with Escape handling, body scroll lock,
 * non-overlapping sticky header controls, and scrollable content region.
 */
export function AnimatedModal({
  open,
  onClose,
  title,
  subtitle,
  badge,
  maxWidthClass = 'max-w-3xl',
  headerActions,
  footer,
  children,
}: AnimatedModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_UNSLOP }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE_UNSLOP }}
            onClick={(event) => event.stopPropagation()}
            className={`w-full ${maxWidthClass} max-h-[88vh] flex flex-col rounded-2xl bg-card text-card-foreground border border-border-strong shadow-2xl overflow-hidden`}
          >
            {/* Dedicated sticky header keeps Close button separated from body media */}
            <div className="px-6 py-4 border-b border-border bg-card flex items-start justify-between gap-4 shrink-0">
              <div className="min-w-0">
                {badge && <div className="mb-1.5">{badge}</div>}
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground truncate">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 truncate">
                    {subtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {headerActions}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-lg bg-surface hover:bg-surface-raised border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Scrollable region with containment so inner scroll never leaks */}
            <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>

            {footer && (
              <div className="px-6 py-3.5 border-t border-border bg-surface/60 shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
