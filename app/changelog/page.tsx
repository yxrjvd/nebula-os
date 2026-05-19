'use client';

import { motion } from 'framer-motion';
import { CHANGELOG } from '@/lib/content';
import AuroraBackground from '@/components/shared/AuroraBackground';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { cn } from '@/lib/utils';

export default function ChangelogPage() {
  return (
    <>
      <section className="relative pt-40 pb-12 overflow-hidden">
        <AuroraBackground intensity="subtle" />

        <div className="container-premium relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="eyebrow mb-6 inline-flex"
          >
            Changelog
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg font-semibold text-smoke mb-6 max-w-3xl text-balance"
          >
            What&apos;s new in Nebula.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-fog text-lg max-w-xl"
          >
            We ship every week. Subscribe to follow along.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-premium max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {CHANGELOG.map((entry, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="card-bento"
              >
                <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      'px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest',
                      entry.type === 'major'
                        ? 'bg-violet/10 text-violet border border-violet/20'
                        : 'bg-white/5 text-fog border border-white/10'
                    )}>
                      {entry.version}
                    </span>
                    <span className="text-xs font-mono text-fog">{entry.date}</span>
                  </div>
                </div>

                <h2 className="font-display text-2xl font-semibold text-smoke mb-4 tracking-tight">
                  {entry.title}
                </h2>

                <ul className="space-y-2">
                  {entry.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-fog leading-relaxed">
                      <div className="w-1 h-1 rounded-full bg-violet mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
