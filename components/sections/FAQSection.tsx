'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ } from '@/lib/content';
import SectionTitle from '@/components/shared/SectionTitle';
import { fadeUp, staggerContainer } from '@/lib/motion';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 relative">
      <div className="container-premium">
        <SectionTitle
          eyebrow="06 · Questions"
          title="Everything you need to know."
          description="Still curious? Reach out and we will get back to you in hours, not days."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto"
        >
          {FAQ.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="border-b border-white/[0.06] last:border-b-0"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-start justify-between gap-6 text-left group"
              >
                <span className="font-display text-lg md:text-xl font-medium text-smoke group-hover:text-violet transition-colors duration-300">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-shrink-0 w-9 h-9 rounded-full glass flex items-center justify-center"
                >
                  <Plus className="w-4 h-4 text-smoke" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-fog leading-relaxed pb-6 max-w-2xl">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
