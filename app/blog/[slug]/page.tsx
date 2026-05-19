'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/content';
import { use } from 'react';

interface BlogArticleProps {
  params: Promise<{ slug: string }>;
}

export default function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = use(params);
  const post = BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0];
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', setProgress);
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[55] h-px bg-white/[0.06]">
        <div
          className="h-full bg-gradient-to-r from-violet to-plasma transition-transform duration-100"
          style={{ transform: `scaleX(${progress})`, transformOrigin: 'left' }}
        />
      </div>

      <article className="pt-40 pb-24">
        <div className="container-premium max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-fog hover:text-smoke transition-colors mb-12 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            All articles
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-6 text-xs font-mono text-fog uppercase tracking-widest">
              <span className="text-violet">{post.category}</span>
              <span className="w-px h-3 bg-white/10" />
              <span>{post.date}</span>
              <span className="w-px h-3 bg-white/10" />
              <span>{post.readTime}</span>
            </div>

            <h1 className="font-display text-display-md font-semibold text-smoke mb-8 leading-[1.05] tracking-tight text-balance">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 mb-12 pb-12 border-b border-white/[0.06]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-plasma flex items-center justify-center text-white font-mono text-xs font-semibold">
                {post.author.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <div className="text-sm text-smoke">{post.author.name}</div>
                <div className="text-xs text-fog">Engineering team</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="prose-custom"
          >
            <p className="text-xl text-smoke leading-relaxed mb-8 font-editorial italic">
              {post.excerpt}
            </p>

            <p className="text-fog leading-relaxed mb-6">
              When we started Nebula in 2023, the idea of shipping AI agents to production sounded
              ambitious. Frontier models were exciting in demos but unreliable in real workflows.
              The infrastructure to run them safely at scale did not exist.
            </p>

            <p className="text-fog leading-relaxed mb-6">
              Three years later, 14,000 teams trust Nebula agents with mission-critical work.
              We learned what works, what breaks, and where the next decade of agent engineering is heading.
            </p>

            <h2 className="font-display text-2xl font-semibold text-smoke mt-12 mb-4 tracking-tight">
              Reliability is the only feature that matters
            </h2>

            <p className="text-fog leading-relaxed mb-6">
              The fastest way to lose a customer is to ship an agent that fails silently.
              Every Nebula agent ships with structured failure modes, automatic retries with backoff,
              and full observability of every step.
            </p>

            <p className="text-fog leading-relaxed mb-6">
              We treat agent reliability the way payments companies treat transaction integrity.
              No magic. No vibes. Just instrumentation, testing, and obsessive incident reviews.
            </p>

            <blockquote className="my-12 pl-6 border-l-2 border-violet">
              <p className="text-2xl font-display font-medium text-smoke leading-snug italic">
                The teams who win with AI agents are the ones who treat them like infrastructure, not magic.
              </p>
            </blockquote>

            <h2 className="font-display text-2xl font-semibold text-smoke mt-12 mb-4 tracking-tight">
              What we shipped this quarter
            </h2>

            <ul className="space-y-3 mb-8 text-fog">
              <li>Custom memory schemas for workspace-specific context</li>
              <li>Native RAG integration with Notion, Linear, and Confluence</li>
              <li>40% improvement on agent cold start latency</li>
              <li>SOC 2 Type II certification</li>
            </ul>

            <p className="text-fog leading-relaxed mb-6">
              The next quarter is about deeper observability and even tighter feedback loops.
              If you are building agents in production, we would love to hear what you are running into.
            </p>
          </motion.div>
        </div>
      </article>

      <style jsx global>{`
        .prose-custom h2 {
          font-family: var(--font-display);
        }
      `}</style>
    </>
  );
}
