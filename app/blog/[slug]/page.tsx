import { getPostBySlug, getAllPosts } from '@/lib/mdx';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const mdxOptions: MDXRemoteProps['options'] = {
    mdxOptions: {
      rehypePlugins: [
        [
          rehypePrettyCode,
          {
            theme: {
              dark: 'github-dark',
              light: 'github-light',
            },
            keepBackground: false,
          },
        ],
      ],
    },
  };

  return (
    <main className="flex-1 bg-background text-foreground pt-24 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150 mb-10"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          <span>All articles</span>
        </Link>

        <header className="mb-12 border-b border-border pb-10">
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface text-muted-foreground border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-5 leading-tight">
            {post.title}
          </h1>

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
          </div>
        </header>

        <article className="prose-article space-y-6 text-base sm:text-[17px] leading-relaxed text-foreground/90 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_p]:text-muted-foreground [&_strong]:text-foreground [&_strong]:font-medium [&_a]:text-primary-ink [&_a]:underline [&_code]:font-mono [&_code]:text-sm">
          <MDXRemote source={post.content} options={mdxOptions} />
        </article>
      </div>
    </main>
  );
}
