import { Star, GitFork, Users, BookOpen, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';
import GithubCalendarClient from './GithubCalendarClient';
import LeetcodeCalendarClient from './LeetcodeCalendarClient';
import { LeetCodeData, fallbackLeetCodeData } from '@/lib/leetcodeSnapshot';

async function getLeetCodeUser(): Promise<LeetCodeData> {
  const query = `
    query userProfileCalendar($username: String!) {
      matchedUser(username: $username) {
        userCalendar {
          activeYears
          streak
          totalActiveDays
          submissionCalendar
        }
        submitStats {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
        }
        profile {
          ranking
          reputation
        }
      }
    }
  `;

  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0',
      },
      body: JSON.stringify({
        query,
        variables: { username: 'shivshankar_Mali' },
      }),
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return fallbackLeetCodeData;
    const d = await res.json();
    const u = d?.data?.matchedUser;
    if (!u) return fallbackLeetCodeData;

    return {
      username: 'shivshankar_Mali',
      ranking: u.profile?.ranking ?? fallbackLeetCodeData.ranking,
      streak: u.userCalendar?.streak ?? fallbackLeetCodeData.streak,
      totalActiveDays: u.userCalendar?.totalActiveDays ?? fallbackLeetCodeData.totalActiveDays,
      acSubmissionNum: u.submitStats?.acSubmissionNum ?? fallbackLeetCodeData.acSubmissionNum,
      submissionCalendar: JSON.parse(u.userCalendar?.submissionCalendar || '{}'),
    };
  } catch {
    return fallbackLeetCodeData;
  }
}

async function getGithubUser() {
  try {
    const res = await fetch('https://api.github.com/users/shiv123-coder', {
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getAllPublicRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      'https://api.github.com/users/shiv123-coder/repos?sort=updated&per_page=100',
      {
        signal: AbortSignal.timeout(3000),
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? (data as GithubRepo[]) : [];
  } catch {
    return [];
  }
}

interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

export default async function GithubDashboard() {
  const [user, allRepos, leetcode] = await Promise.all([
    getGithubUser(),
    getAllPublicRepos(),
    getLeetCodeUser(),
  ]);

  const repos = allRepos.slice(0, 6);
  const totalStars = allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = allRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

  return (
    <section
      id="activity"
      className="relative py-20 md:py-28 bg-background text-foreground border-t border-border"
    >
      <span id="github" className="absolute -top-20" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-ink mb-2">Coding activity</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
              LeetCode and GitHub heatmaps
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Daily problem-solving records and open-source repository updates.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://leetcode.com/u/shivshankar_Mali/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 px-3.5 rounded-full border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
            >
              <SiLeetcode className="w-3.5 h-3.5 text-muted-foreground" />
              <span>LeetCode</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            </a>
            <a
              href="https://github.com/shiv123-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 px-3.5 rounded-full border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
            >
              <FaGithub className="w-3.5 h-3.5 text-muted-foreground" />
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            </a>
            <a
              href="https://www.codechef.com/users/shiv_core"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 px-3.5 rounded-full border border-border bg-surface hover:bg-surface-raised text-xs font-medium text-foreground transition-colors duration-150"
            >
              <SiCodechef className="w-3.5 h-3.5 text-muted-foreground" />
              <span>CodeChef</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mb-12">
          <LeetcodeCalendarClient data={leetcode} />
        </div>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground mb-1 flex items-center gap-2.5">
              <FaGithub className="w-5 h-5 text-muted-foreground" />
              <span>GitHub contributions</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Profile metrics and recently updated repositories.
            </p>
          </div>
          <a
            href="https://github.com/shiv123-coder"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-ink hover:underline"
          >
            <span>Open GitHub profile</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
          </a>
        </div>

        {user && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-5 rounded-2xl border border-border bg-surface flex items-center gap-4">
              <div className="p-2.5 bg-card border border-border rounded-xl text-muted-foreground">
                <Users className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground tabular-nums">
                  {user.followers}
                </p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-border bg-surface flex items-center gap-4">
              <div className="p-2.5 bg-card border border-border rounded-xl text-muted-foreground">
                <BookOpen className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground tabular-nums">
                  {user.public_repos}
                </p>
                <p className="text-xs text-muted-foreground">Public repos</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-border bg-surface flex items-center gap-4">
              <div className="p-2.5 bg-card border border-border rounded-xl text-primary-ink">
                <Star className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground tabular-nums">{totalStars}</p>
                <p className="text-xs text-muted-foreground">Repository stars</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-border bg-surface flex items-center gap-4">
              <div className="p-2.5 bg-card border border-border rounded-xl text-primary-ink">
                <GitFork className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground tabular-nums">{totalForks}</p>
                <p className="text-xs text-muted-foreground">Repository forks</p>
              </div>
            </div>
          </div>
        )}

        <div className="mb-12">
          <GithubCalendarClient />
        </div>

        <h3 className="text-xl font-semibold text-foreground tracking-tight mb-5">
          Recently updated repositories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.isArray(repos) && repos.length > 0 ? (
            (repos as GithubRepo[]).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors duration-150 flex flex-col"
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <BookOpen className="w-4 h-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                  <h4 className="font-semibold text-foreground group-hover:text-primary-ink transition-colors duration-150 truncate">
                    {repo.name}
                  </h4>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-5 flex-1">
                  {repo.description || 'Repository source code and documentation.'}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground tabular-nums">
                  {repo.language && (
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span>{repo.language}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{repo.stargazers_count}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{repo.forks_count}</span>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              Repositories are temporarily unavailable. Visit GitHub directly to browse source code.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
