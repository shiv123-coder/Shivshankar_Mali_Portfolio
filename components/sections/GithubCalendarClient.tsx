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
          light: ['#e8dfd0', '#fde68a', '#f59e0b', '#d97706', '#92400e'],
          dark: ['#262421', '#451a03', '#92400e', '#d97706', '#f59e0b'],
        }}
        fontSize={13}
        blockSize={12}
        blockMargin={4}
      />
    </div>
  );
}
