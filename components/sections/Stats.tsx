'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '@/lib/content';
import { fadeUp, staggerContainer } from '@/lib/motion';

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;

    const numericMatch = value.match(/[\d.]+/);
    if (!numericMatch) {
      setDisplay(value);
      return;
    }

    const numeric = parseFloat(numericMatch[0]);
    const suffix = value.replace(numericMatch[0], '');
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = numeric * eased;
      const formatted = numeric % 1 === 0 ? Math.floor(current).toString() : current.toFixed(2);
      setDisplay(formatted + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

export default function Stats() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container-premium">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative bg-graphite p-8 md:p-10 group hover:bg-charcoal transition-colors duration-500"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-fog mb-4">
                0{i + 1}
              </div>
              <div className="font-display text-4xl md:text-5xl font-semibold text-smoke tracking-tight mb-3">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="text-sm text-fog">
                {stat.label}
              </div>
              <div
                aria-hidden
                className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r from-violet to-plasma"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
