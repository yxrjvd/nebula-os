'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, ArrowUpRight } from 'lucide-react';
import { PRICING } from '@/lib/content';
import SectionTitle from '@/components/shared/SectionTitle';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { cn } from '@/lib/utils';

export default function Pricing() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container-premium">
        <SectionTitle
          eyebrow="05 · Pricing"
          title="Simple pricing. No surprises."
          description="Start free. Scale as you ship. Cancel anytime."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {PRICING.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={cn(
                'relative rounded-2xl p-8 flex flex-col',
                plan.highlighted
                  ? 'bg-gradient-to-b from-violet/[0.08] to-graphite border border-violet/30 shadow-[0_0_60px_-15px_rgba(124,92,255,0.4)]'
                  : 'bg-graphite border border-white/[0.06]'
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-violet text-white text-[10px] font-mono uppercase tracking-widest">
                    Most popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-2xl font-semibold text-smoke mb-2">{plan.name}</h3>
                <p className="text-sm text-fog leading-relaxed">{plan.description}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-white/[0.06]">
                {plan.price !== null ? (
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-5xl font-semibold text-smoke">${plan.price}</span>
                    <span className="text-fog text-sm">/month</span>
                  </div>
                ) : (
                  <div className="font-display text-3xl font-semibold text-smoke">Let&apos;s talk</div>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-smoke">
                    <Check className="w-4 h-4 text-violet flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#"
                className={cn(
                  'w-full justify-center',
                  plan.highlighted ? 'btn-primary' : 'btn-secondary'
                )}
              >
                {plan.cta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
