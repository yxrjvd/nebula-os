'use client';

import { motion } from 'framer-motion';
import Pricing from '@/components/sections/Pricing';
import FAQSection from '@/components/sections/FAQSection';
import AuroraBackground from '@/components/shared/AuroraBackground';

export default function PricingPage() {
  return (
    <>
      <section className="relative pt-40 pb-12 overflow-hidden">
        <AuroraBackground intensity="subtle" />

        <div className="container-premium relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="eyebrow mb-6 inline-flex"
          >
            Pricing
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-lg font-semibold text-smoke mb-6 max-w-3xl mx-auto text-balance"
          >
            Plans that scale with your ambition.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-fog text-lg max-w-xl mx-auto"
          >
            Start free. Pay only for completed agent runs. No hidden fees.
          </motion.p>
        </div>
      </section>

      <Pricing />
      <FAQSection />
    </>
  );
}
