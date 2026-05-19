'use client';

import { motion } from 'framer-motion';
import Features from '@/components/sections/Features';
import ProductDemo from '@/components/sections/ProductDemo';
import UseCases from '@/components/sections/UseCases';
import FinalCTA from '@/components/sections/FinalCTA';
import AuroraBackground from '@/components/shared/AuroraBackground';
import AnimatedText from '@/components/shared/AnimatedText';

export default function ProductPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 overflow-hidden">
        <AuroraBackground intensity="medium" />

        <div className="container-premium relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="eyebrow mb-8 inline-flex"
          >
            The Product
          </motion.span>

          <AnimatedText
            text="An AI workforce that thinks, plans, and ships."
            as="h1"
            className="font-display text-display-lg font-semibold text-smoke mb-8 max-w-4xl text-balance"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-fog text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            Nebula is a platform for building, deploying, and operating autonomous AI agents at production scale.
          </motion.p>
        </div>
      </section>

      <Features />
      <ProductDemo />
      <UseCases />
      <FinalCTA />
    </>
  );
}
