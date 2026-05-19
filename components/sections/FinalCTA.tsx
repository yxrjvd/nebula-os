'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import AuroraBackground from '@/components/shared/AuroraBackground';
import MagneticButton from '@/components/shared/MagneticButton';
import { fadeUp, staggerContainer } from '@/lib/motion';

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-40 relative overflow-hidden">
      <AuroraBackground intensity="strong" />

      <div className="container-premium relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow mb-8 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
            Start free, no card required
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="font-display text-display-lg font-semibold text-smoke mb-6 text-balance"
          >
            Stop managing tools.
            <br />
            <span className="gradient-violet">Start managing outcomes.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-fog max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Your first agent ships today. Setup takes 4 minutes.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#" className="btn-primary">
              Start free trial
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
            <Link href="#" className="btn-secondary">
              Book a demo
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-mono text-fog"
          >
            <span>14-day free trial</span>
            <span className="w-px h-3 bg-white/10" />
            <span>No credit card required</span>
            <span className="w-px h-3 bg-white/10" />
            <span>Cancel anytime</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
