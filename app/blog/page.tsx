'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/content';
import AuroraBackground from '@/components/shared/AuroraBackground';
import { fadeUp, staggerContainer } from '@/lib/motion';

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <section className="relative pt-40 pb-16 overflow-hidden">
        <AuroraBackground intensity="subtle" />

        <div className="container-premium relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="eyebrow mb-6 inline-flex"
          >
            Writing
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg font-semibold text-smoke mb-6 max-w-3xl text-balance"
          >
            Notes from the team building Nebula.
          </motion.h1>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16"
          >
            <Link href={`/blog/${featured.slug}`} className="group block card-bento p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6 text-xs font-mono text-fog uppercase tracking-widest">
                    <span className="text-violet">{featured.category}</span>
                    <span className="w-px h-3 bg-white/10" />
                    <span>{featured.date}</span>
                    <span className="w-px h-3 bg-white/10" />
                    <span>{featured.readTime}</span>
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-smoke mb-4 tracking-tight group-hover:text-violet transition-colors duration-500">
                    {featured.title}
                  </h2>
                  <p className="text-fog leading-relaxed mb-6">{featured.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-smoke">
                    Read article
                    <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
                  </span>
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet/20 via-plasma/10 to-transparent" />
                  <div className="absolute inset-0 grain opacity-10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet to-plasma blur-2xl opacity-60" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {rest.map((post) => (
              <motion.div key={post.slug} variants={fadeUp}>
                <Link href={`/blog/${post.slug}`} className="block card-bento group h-full">
                  <div className="aspect-[16/10] rounded-lg overflow-hidden mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-violet/15 via-plasma/8 to-transparent" />
                    <div className="absolute inset-0 grain opacity-10" />
                  </div>
                  <div className="flex items-center gap-3 mb-3 text-[10px] font-mono text-fog uppercase tracking-widest">
                    <span className="text-violet">{post.category}</span>
                    <span className="w-px h-3 bg-white/10" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-smoke mb-3 tracking-tight group-hover:text-violet transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-fog text-sm leading-relaxed">{post.excerpt}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
