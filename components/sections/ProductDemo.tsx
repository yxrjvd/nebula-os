'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import SectionTitle from '@/components/shared/SectionTitle';
import { Check, Sparkles } from 'lucide-react';

const STEPS = [
  {
    label: 'You give the goal',
    code: 'Find 20 SaaS companies hiring SDRs and draft outreach.',
    status: 'input',
  },
  {
    label: 'Agent plans',
    code: '✓ Search Crunchbase for SaaS companies\n✓ Filter by recent SDR job posts\n✓ Cross-reference with LinkedIn\n✓ Draft personalized outreach',
    status: 'planning',
  },
  {
    label: 'Agent executes',
    code: '→ Found 23 matches\n→ Verified 20 active roles\n→ Drafted 20 emails\n→ Ready for review',
    status: 'complete',
  },
];

export default function ProductDemo() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section ref={ref} className="py-24 md:py-32 relative">
      <div className="container-premium">
        <SectionTitle
          eyebrow="02 · How it works"
          title="From goal to done in three steps."
          description="No prompt engineering. No glue code. Just outcomes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="space-y-3">
              {STEPS.map((step, i) => (
                <StepCard key={i} step={step} index={i} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                  <div className="w-3 h-3 rounded-full bg-white/10" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-fog">
                  agent_007.run
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
                  <span className="text-[10px] font-mono text-acid">LIVE</span>
                </div>
              </div>

              <div className="p-6 md:p-8 min-h-[400px] bg-graphite">
                <DemoTerminal />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: typeof STEPS[number];
  index: number;
}) {
  return (
    <motion.div
      className="relative glass rounded-xl p-5 border-l-2 border-white/[0.06] hover:border-violet/40 transition-colors duration-500"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-violet/10 border border-violet/20 flex items-center justify-center">
          <span className="font-mono text-xs text-violet">0{index + 1}</span>
        </div>
        <div className="flex-1">
          <h4 className="font-display font-semibold text-smoke mb-1">{step.label}</h4>
          <p className="text-xs text-fog leading-relaxed font-mono whitespace-pre-line">
            {step.code}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function DemoTerminal() {
  return (
    <div className="font-mono text-sm space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-fog text-xs">
          <span className="text-violet">$</span> nebula run
        </div>
        <div className="text-smoke">
          Find 20 SaaS companies hiring SDRs and draft personalized outreach.
        </div>
      </div>

      <div className="h-px bg-white/[0.06]" />

      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs text-violet">
          <Sparkles className="w-3 h-3" />
          <span>Planning</span>
        </div>
        <div className="space-y-1.5 text-xs">
          <PlanLine text="Search Crunchbase for SaaS companies" delay={0} />
          <PlanLine text="Filter by recent SDR job posts (last 14 days)" delay={0.4} />
          <PlanLine text="Cross-reference LinkedIn for hiring managers" delay={0.8} />
          <PlanLine text="Generate personalized outreach per company" delay={1.2} />
          <PlanLine text="Format and stage in your Outbox" delay={1.6} />
        </div>
      </div>

      <div className="h-px bg-white/[0.06]" />

      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs text-acid">
          <Check className="w-3 h-3" />
          <span>Result</span>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-3">
          <ResultStat label="Found" value="23" />
          <ResultStat label="Drafted" value="20" />
          <ResultStat label="Time" value="4:12" />
        </div>
      </div>

      <div className="pt-3 flex items-center gap-2">
        <button className="text-xs px-3 py-2 rounded-md bg-violet hover:bg-violet-dim text-white transition-colors font-mono">
          Review and send
        </button>
        <button className="text-xs px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 text-smoke transition-colors font-mono">
          Refine
        </button>
      </div>
    </div>
  );
}

function PlanLine({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-2 text-fog"
    >
      <Check className="w-3 h-3 text-acid flex-shrink-0" />
      <span>{text}</span>
    </motion.div>
  );
}

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-charcoal rounded-lg p-3 border border-white/[0.04]">
      <div className="text-[9px] uppercase tracking-widest text-fog mb-1">{label}</div>
      <div className="font-display text-xl font-semibold text-smoke">{value}</div>
    </div>
  );
}
