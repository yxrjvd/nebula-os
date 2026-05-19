'use client';

import { motion } from 'framer-motion';
import { COMPANIES } from '@/lib/content';

export default function LogoMarquee() {
  const items = [...COMPANIES, ...COMPANIES];

  return (
    <section className="py-16 md:py-24 border-y border-white/[0.04]">
      <div className="container-premium">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-xs font-mono uppercase tracking-widest text-fog mb-10"
        >
          Trusted by teams shipping AI in production
        </motion.p>
      </div>

      <div className="relative overflow-hidden mask-fade-sides">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-16 md:gap-24 whitespace-nowrap"
        >
          {items.map((company, i) => (
            <div
              key={i}
              className="font-display text-2xl md:text-3xl font-medium text-fog/60 hover:text-smoke transition-colors duration-500 tracking-tight"
            >
              {company}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
