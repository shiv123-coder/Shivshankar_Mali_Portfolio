import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 bg-background text-foreground pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <header className="mb-14 pb-10 border-b border-border">
          <p className="text-sm font-medium text-primary-ink mb-3">Technical writing</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
            Engineering notes
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Case studies on underwriting pipelines, AI integrations, and production web systems.
          </p>
        </header>

        <div className="divide-y divide-border">
          {posts.length === 0 ? (
            <p className="text-muted-foreground py-8">No posts published yet.</p>
          ) : (
            posts.map((post) => (
              <article key={post.slug} className="group relative py-10 first:pt-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="absolute inset-0 z-10"
                  aria-label={post.title}
                />

                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-2 group-hover:text-primary-ink transition-colors duration-150">
                  {post.title}
                </h2>

                <p className="text-muted-foreground mb-5 leading-relaxed max-w-2xl">
                  {post.description}
                </p>

                <div className="flex items-center gap-6 text-sm text-muted-foreground tabular-nums">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" strokeWidth={1.5} />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </time>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                    <span>{post.readingTime}</span>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 text-primary-ink font-medium">
                    <span>Read article</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
