'use client';

import { motion } from 'framer-motion';
import FAQSection from '@/components/sections/FAQSection';
import AuroraBackground from '@/components/shared/AuroraBackground';

export default function FAQPage() {
  return (
    <>
      <section className="relative pt-40 pb-12 overflow-hidden">
        <AuroraBackground intensity="subtle" />

        <div className="container-premium relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="eyebrow mb-6 inline-flex"
          >
            FAQ
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg font-semibold text-smoke mb-6 max-w-3xl mx-auto text-balance"
          >
            Common questions, real answers.
          </motion.h1>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
