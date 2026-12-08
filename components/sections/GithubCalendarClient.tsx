'use client';

import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

export default function GithubCalendarClient() {
  const { resolvedTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const colorScheme = isMounted && resolvedTheme === 'dark' ? 'dark' : 'light';

  return (
    <div className="p-6 sm:p-8 rounded-2xl border border-border bg-surface overflow-x-auto flex items-center justify-center w-full">
      <GitHubCalendar
        username="shiv123-coder"
        colorScheme={colorScheme}
        theme={{
          light: ['#ebedf0', '#b6d8ff', '#66b0ff', '#1e88ff', '#0066cc'],
          dark: ['#1d1d21', '#0f3359', '#155496', '#1d77d4', '#2997ff'],
        }}
        fontSize={13}
        blockSize={12}
        blockMargin={4}
      />
    </div>
  );
}
