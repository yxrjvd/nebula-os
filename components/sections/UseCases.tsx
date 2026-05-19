'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { USE_CASES } from '@/lib/content';
import SectionTitle from '@/components/shared/SectionTitle';
import { fadeUp, staggerContainer } from '@/lib/motion';

export default function UseCases() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container-premium">
        <SectionTitle
          eyebrow="03 · Use cases"
          title="Built for every team in your company."
          description="Sales, support, ops, engineering. If a workflow can be defined, it can be automated."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {USE_CASES.map((useCase, i) => (
            <UseCaseCard key={i} useCase={useCase} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function UseCaseCard({
  useCase,
  index,
}: {
  useCase: typeof USE_CASES[number];
  index: number;
}) {
  return (
    <motion.a
      href="#"
      variants={fadeUp}
      className="card-bento group cursor-pointer flex flex-col justify-between min-h-[280px]"
    >
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-mono uppercase tracking-widest text-fog">
          {useCase.category}
        </span>
        <motion.div
          className="w-9 h-9 rounded-lg glass flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity"
          whileHover={{ rotate: 45 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight className="w-4 h-4 text-smoke" />
        </motion.div>
      </div>

      <div className="mt-auto">
        <h3 className="font-display text-2xl font-semibold text-smoke tracking-tight mb-3 group-hover:text-violet transition-colors duration-500">
          {useCase.title}
        </h3>
        <p className="text-fog text-sm leading-relaxed">
          {useCase.description}
        </p>
      </div>

      <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center justify-between">
        <span className="text-xs text-fog font-mono">Read case study</span>
        <span className="text-xs text-violet font-mono">0{index + 1}/06</span>
      </div>
    </motion.a>
  );
}
