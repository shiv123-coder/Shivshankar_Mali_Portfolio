'use client';

import { useState, useMemo } from 'react';
import { SiLeetcode } from 'react-icons/si';
import { ExternalLink, Flame, Calendar, Trophy, CheckCircle2 } from 'lucide-react';
import { LeetCodeData, fallbackLeetCodeData } from '@/lib/leetcodeSnapshot';

interface Props {
  data?: LeetCodeData;
}

interface DayCell {
  date: string;
  dayOfWeek: number;
  count: number;
  dayOfMonth: number;
  monthName: string;
  formattedDate: string;
}

interface MonthLabel {
  weekIndex: number;
  month: string;
}

export default function LeetcodeCalendarClient({ data = fallbackLeetCodeData }: Props) {
  const [hoveredDay, setHoveredDay] = useState<{
    cell: DayCell;
    x: number;
    y: number;
  } | null>(null);

  const totalSolved = data.acSubmissionNum.find((s) => s.difficulty === 'All')?.count ?? 302;
  const easySolved = data.acSubmissionNum.find((s) => s.difficulty === 'Easy')?.count ?? 185;
  const mediumSolved = data.acSubmissionNum.find((s) => s.difficulty === 'Medium')?.count ?? 101;
  const hardSolved = data.acSubmissionNum.find((s) => s.difficulty === 'Hard')?.count ?? 16;
  const streak = data.streak || 109;
  const activeDays = data.totalActiveDays || 216;
  const rank = data.ranking || 511775;

  const { weeks, monthLabels, totalSubmissionsInYear } = useMemo(() => {
    const dateCounts = new Map<string, number>();
    let totalSubmissions = 0;

    for (const [ts, count] of Object.entries(data.submissionCalendar)) {
      const d = new Date(Number(ts) * 1000);
      const key = d.toISOString().split('T')[0];
      dateCounts.set(key, count);
      totalSubmissions += count;
    }

    const today = new Date();
    const endDayOfWeek = today.getDay();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 364 - endDayOfWeek);

    const days: DayCell[] = [];
    const cur = new Date(startDate);

    while (cur <= today) {
      const dateStr = cur.toISOString().split('T')[0];
      const count = dateCounts.get(dateStr) || 0;
      days.push({
        date: dateStr,
        dayOfWeek: cur.getDay(),
        count,
        dayOfMonth: cur.getDate(),
        monthName: cur.toLocaleString('en-US', { month: 'short' }),
        formattedDate: cur.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      });
      cur.setDate(cur.getDate() + 1);
    }

    const weekCols: DayCell[][] = [];
    let currentWeek: DayCell[] = [];

    for (const day of days) {
      currentWeek.push(day);
      if (day.dayOfWeek === 6) {
        weekCols.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      weekCols.push(currentWeek);
    }

    const labels: MonthLabel[] = [];
    let lastMonth = '';

    weekCols.forEach((week, wIndex) => {
      const dayWithFirst = week.find((d) => d.dayOfMonth <= 7);
      if (dayWithFirst && dayWithFirst.monthName !== lastMonth) {
        labels.push({ weekIndex: wIndex, month: dayWithFirst.monthName });
        lastMonth = dayWithFirst.monthName;
      }
    });

    return {
      weeks: weekCols,
      monthLabels: labels,
      totalSubmissionsInYear: totalSubmissions,
    };
  }, [data]);

  const getCellColor = (count: number) => {
    if (count === 0) return 'bg-surface-raised border-border hover:border-border-strong';
    if (count === 1) return 'bg-primary/30 border-primary/35 hover:bg-primary/45';
    if (count === 2) return 'bg-primary/65 border-primary/70 hover:bg-primary/80';
    return 'bg-primary border-primary hover:bg-primary/90';
  };

  return (
    <div className="p-6 md:p-8 rounded-2xl border border-border bg-surface">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-card border border-border text-foreground">
            <SiLeetcode className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="text-xl font-semibold text-foreground tracking-tight">
                LeetCode activity
              </h3>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-card text-muted-foreground border border-border">
                @{data.username}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              Submission cadence, difficulty split, and streak metrics.
            </p>
          </div>
        </div>

        <a
          href={`https://leetcode.com/u/${data.username}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-2 px-4 rounded-full text-xs font-medium bg-card hover:bg-surface-raised text-foreground border border-border transition-colors duration-150 self-start lg:self-auto"
        >
          <span>View profile</span>
          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        <div className="p-4 rounded-xl border border-border bg-card">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Total solved</span>
          </div>
          <div className="text-2xl font-semibold text-foreground tabular-nums">{totalSolved}</div>
          <div className="flex items-center gap-2 mt-1.5 text-[11px] font-mono text-muted-foreground tabular-nums">
            <span>E {easySolved}</span>
            <span>·</span>
            <span>M {mediumSolved}</span>
            <span>·</span>
            <span>H {hardSolved}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
            <Flame className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Max streak</span>
          </div>
          <div className="text-2xl font-semibold text-foreground tabular-nums">{streak} days</div>
          <p className="text-xs text-muted-foreground mt-1.5">Daily solves</p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
            <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Active days</span>
          </div>
          <div className="text-2xl font-semibold text-foreground tabular-nums">{activeDays}</div>
          <p className="text-xs text-muted-foreground mt-1.5">Recorded days</p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
            <Trophy className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Global rank</span>
          </div>
          <div className="text-2xl font-semibold text-foreground tabular-nums">
            ~{rank.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">Global standing</p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card col-span-2 sm:col-span-1">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>Submissions</span>
          </div>
          <div className="text-2xl font-semibold text-foreground tabular-nums">
            {totalSubmissionsInYear}
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">Last 365 days</p>
        </div>
      </div>

      <div className="relative">
        <div className="overflow-x-auto pb-3">
          <div className="min-w-[760px] flex flex-col">
            <div className="flex text-[11px] font-mono text-muted-foreground mb-2 pl-9">
              {weeks.map((_, index) => {
                const label = monthLabels.find((m) => m.weekIndex === index);
                return (
                  <div key={index} className="w-[14px] mr-[3px] text-left shrink-0">
                    {label ? (
                      <span className="font-medium text-foreground/80">{label.month}</span>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="flex">
              <div className="flex flex-col justify-between text-[10px] font-mono text-muted-foreground pr-2 py-0.5 select-none h-[116px]">
                <span className="h-[14px] leading-[14px]" />
                <span className="h-[14px] leading-[14px]">Mon</span>
                <span className="h-[14px] leading-[14px]" />
                <span className="h-[14px] leading-[14px]">Wed</span>
                <span className="h-[14px] leading-[14px]" />
                <span className="h-[14px] leading-[14px]">Fri</span>
                <span className="h-[14px] leading-[14px]" />
              </div>

              <div className="flex gap-[3px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredDay({
                            cell: day,
                            x: rect.left + rect.width / 2,
                            y: rect.top,
                          });
                        }}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`w-[14px] h-[14px] rounded-[3px] border transition-colors duration-150 cursor-pointer ${getCellColor(
                          day.count
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {hoveredDay && (
          <div
            style={{
              position: 'fixed',
              left: `${hoveredDay.x}px`,
              top: `${hoveredDay.y - 10}px`,
              transform: 'translate(-50%, -100%)',
              pointerEvents: 'none',
              zIndex: 9999,
            }}
            className="px-3 py-2 rounded-lg bg-card border border-border text-xs shadow-lg text-card-foreground whitespace-nowrap"
          >
            <div className="font-medium text-foreground flex items-center gap-1.5 tabular-nums">
              <span
                className={`w-2 h-2 rounded-full ${
                  hoveredDay.cell.count > 0 ? 'bg-primary' : 'bg-muted-foreground'
                }`}
              />
              <span>
                {hoveredDay.cell.count === 0
                  ? 'No submissions'
                  : `${hoveredDay.cell.count} submission${hoveredDay.cell.count > 1 ? 's' : ''}`}
              </span>
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">
              {hoveredDay.cell.formattedDate}
            </div>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="tabular-nums">
            <span className="font-medium text-foreground">{totalSubmissionsInYear}</span> total
            submissions in the last year
          </div>

          <div className="flex items-center gap-2">
            <span>Less</span>
            <span className="w-3 h-3 rounded-[3px] bg-surface-raised border border-border" />
            <span className="w-3 h-3 rounded-[3px] bg-primary/30 border border-primary/35" />
            <span className="w-3 h-3 rounded-[3px] bg-primary/65 border border-primary/70" />
            <span className="w-3 h-3 rounded-[3px] bg-primary border border-primary" />
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
