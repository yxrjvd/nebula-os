'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/content';
import SectionTitle from '@/components/shared/SectionTitle';
import { fadeUp, staggerContainer } from '@/lib/motion';

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container-premium">
        <SectionTitle
          eyebrow="04 · Social proof"
          title="Loved by teams shipping production AI."
          description="What founders, CTOs, and ops leaders say after deploying Nebula."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`card-bento ${i === 0 ? 'lg:col-span-2 lg:row-span-1' : ''}`}
            >
              <Quote className="w-6 h-6 text-violet/60 mb-4" strokeWidth={1.5} />
              <p className={`text-smoke leading-relaxed mb-6 ${i === 0 ? 'text-xl md:text-2xl font-display font-medium' : 'text-base'}`}>
                {testimonial.quote}
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-plasma flex items-center justify-center text-white font-mono text-xs font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-medium text-smoke">{testimonial.name}</div>
                  <div className="text-xs text-fog">{testimonial.role} · {testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
