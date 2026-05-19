'use client';

import { motion } from 'framer-motion';
import AnimatedText from '@/components/shared/AnimatedText';
import AuroraBackground from '@/components/shared/AuroraBackground';
import { fadeUp, staggerContainer } from '@/lib/motion';
import FinalCTA from '@/components/sections/FinalCTA';

const VALUES = [
  {
    number: '01',
    title: 'Outcomes over outputs',
    description: 'We ship products that finish jobs, not tools that demo well.',
  },
  {
    number: '02',
    title: 'Calm by default',
    description: 'No notifications. No urgency theater. Software should feel quiet.',
  },
  {
    number: '03',
    title: 'Trust through restraint',
    description: 'We earn it by shipping reliably, not by promising loudly.',
  },
  {
    number: '04',
    title: 'Distribution is design',
    description: 'How a product spreads is part of how it is built.',
  },
];

const TIMELINE = [
  { year: '2023', event: 'Founded in San Francisco by 4 former AI infra engineers' },
  { year: '2024', event: 'Seed round of $12M led by Sequoia' },
  { year: '2024', event: 'Public beta launches with 200 design partners' },
  { year: '2025', event: 'Series A of $48M, 14,000 teams onboard' },
  { year: '2026', event: 'You are here' },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 overflow-hidden">
        <AuroraBackground intensity="subtle" />

        <div className="container-premium relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="eyebrow mb-8 inline-flex"
          >
            About Nebula
          </motion.span>

          <AnimatedText
            text="We are building the operating system for autonomous work."
            as="h1"
            className="font-display text-display-lg font-semibold text-smoke mb-8 max-w-4xl text-balance"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-fog text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            Software told humans what to do for 50 years. We think the next 50 will flip that.
            Humans set the goals. Software does the work. We are betting our company on it.
          </motion.p>
        </div>
      </section>

      <section className="py-24 border-y border-white/[0.04]">
        <div className="container-premium">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start"
          >
            <motion.div variants={fadeUp}>
              <span className="eyebrow mb-6 inline-flex">Our mission</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-smoke leading-tight tracking-tight">
                Give every team an autonomous workforce.
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="space-y-6 text-fog leading-relaxed">
              <p>
                Most companies waste 60% of their time on work nobody enjoys. Status updates.
                Data wrangling. Routing tickets. Drafting outreach. Reconciling spreadsheets.
              </p>
              <p>
                That work is necessary. It is not human work. It is agent work.
              </p>
              <p>
                Nebula gives teams the autonomous workers they always wanted. Not chatbots that need
                handholding. Real workers that finish jobs end to end.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-premium">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mb-16"
          >
            <motion.span variants={fadeUp} className="eyebrow mb-6 inline-flex">Values</motion.span>
            <motion.h2 variants={fadeUp} className="font-display text-display-md font-semibold text-smoke text-balance max-w-2xl">
              What we believe.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {VALUES.map((value) => (
              <motion.div key={value.number} variants={fadeUp} className="card-bento">
                <div className="font-mono text-xs text-violet mb-6">{value.number}</div>
                <h3 className="font-display text-xl font-semibold text-smoke mb-3 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-fog text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-white/[0.04]">
        <div className="container-premium">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mb-16"
          >
            <motion.span variants={fadeUp} className="eyebrow mb-6 inline-flex">Timeline</motion.span>
            <motion.h2 variants={fadeUp} className="font-display text-display-md font-semibold text-smoke text-balance max-w-2xl">
              The story so far.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-2xl mx-auto"
          >
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex gap-8 py-6 border-b border-white/[0.06] last:border-0"
              >
                <div className="font-mono text-sm text-violet w-20 flex-shrink-0 pt-1">{item.year}</div>
                <div className="text-smoke leading-relaxed">{item.event}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
