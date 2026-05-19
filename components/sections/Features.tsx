'use client';

import { motion } from 'framer-motion';
import { useRef, MouseEvent } from 'react';
import { Network, Cpu, Brain, Plug, Shield, Eye } from 'lucide-react';
import { FEATURES } from '@/lib/content';
import SectionTitle from '@/components/shared/SectionTitle';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer } from '@/lib/motion';

const iconMap = {
  network: Network,
  cpu: Cpu,
  brain: Brain,
  plug: Plug,
  shield: Shield,
  eye: Eye,
};

const sizeMap: Record<string, string> = {
  large: 'md:col-span-2 md:row-span-2',
  wide: 'md:col-span-2 md:row-span-1',
  square: 'md:col-span-1 md:row-span-1',
};

interface BentoCardProps {
  feature: typeof FEATURES[number];
  index: number;
}

function BentoCard({ feature, index }: BentoCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = iconMap[feature.icon as keyof typeof iconMap];

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty('--mouse-x', `${x}%`);
    ref.current.style.setProperty('--mouse-y', `${y}%`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      variants={fadeUp}
      className={cn(
        'card-bento group min-h-[260px] flex flex-col',
        sizeMap[feature.size]
      )}
    >
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-6 flex items-center justify-between">
          <div className="w-11 h-11 rounded-xl glass flex items-center justify-center">
            <Icon className="w-5 h-5 text-violet" strokeWidth={1.5} />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-fog">
            0{index + 1}
          </span>
        </div>

        <div className="mt-auto">
          <h3 className="font-display text-xl md:text-2xl font-semibold text-smoke mb-3 tracking-tight">
            {feature.title}
          </h3>
          <p className="text-fog text-sm leading-relaxed max-w-md">
            {feature.description}
          </p>
        </div>

        {feature.size === 'large' && (
          <div className="absolute top-1/2 right-8 -translate-y-1/2 opacity-30 group-hover:opacity-60 transition-opacity duration-700">
            <NetworkVisual />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function NetworkVisual() {
  return (
    <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
      <circle cx="90" cy="90" r="6" fill="#7C5CFF" />
      <circle cx="30" cy="40" r="4" fill="#4DA8FF" opacity="0.7" />
      <circle cx="150" cy="40" r="4" fill="#4DA8FF" opacity="0.7" />
      <circle cx="30" cy="140" r="4" fill="#4DA8FF" opacity="0.7" />
      <circle cx="150" cy="140" r="4" fill="#4DA8FF" opacity="0.7" />
      <circle cx="90" cy="20" r="3" fill="#C5FF4A" opacity="0.5" />
      <circle cx="90" cy="160" r="3" fill="#C5FF4A" opacity="0.5" />
      <line x1="90" y1="90" x2="30" y2="40" stroke="#7C5CFF" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="90" y1="90" x2="150" y2="40" stroke="#7C5CFF" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="90" y1="90" x2="30" y2="140" stroke="#7C5CFF" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="90" y1="90" x2="150" y2="140" stroke="#7C5CFF" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="90" y1="90" x2="90" y2="20" stroke="#7C5CFF" strokeOpacity="0.15" strokeWidth="1" />
      <line x1="90" y1="90" x2="90" y2="160" stroke="#7C5CFF" strokeOpacity="0.15" strokeWidth="1" />
      <circle cx="90" cy="90" r="20" fill="none" stroke="#7C5CFF" strokeOpacity="0.3" strokeWidth="1">
        <animate attributeName="r" from="6" to="40" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="0.6" to="0" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export default function Features() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container-premium">
        <SectionTitle
          eyebrow="01 · Capabilities"
          title="Built for teams that ship."
          description="Every feature you need to deploy autonomous AI in production. Nothing you do not."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[260px]"
        >
          {FEATURES.map((feature, i) => (
            <BentoCard key={i} feature={feature} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
