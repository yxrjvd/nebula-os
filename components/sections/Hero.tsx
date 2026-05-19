'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import { HERO } from '@/lib/content';
import AuroraBackground from '@/components/shared/AuroraBackground';
import MagneticButton from '@/components/shared/MagneticButton';
import { EASE_PREMIUM } from '@/lib/motion';

export default function Hero() {
  const headlineWords = HERO.headline.split('\n');

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      <AuroraBackground intensity="medium" />

      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
        }}
      />

      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.2 }}
              className="inline-flex mb-8"
            >
              <span className="eyebrow">
                <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
                {HERO.eyebrow}
              </span>
            </motion.div>

            <h1 className="font-display font-semibold text-display-xl text-smoke mb-8">
              {headlineWords.map((line, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden">
                  {line.split(' ').map((word, wordIdx) => (
                    <span key={wordIdx} className="inline-block overflow-hidden mr-[0.2em]">
                      <motion.span
                        initial={{ y: '110%' }}
                        animate={{ y: '0%' }}
                        transition={{
                          duration: 0.9,
                          ease: EASE_PREMIUM,
                          delay: 0.4 + lineIdx * 0.12 + wordIdx * 0.06,
                        }}
                        className="inline-block"
                      >
                        {wordIdx === line.split(' ').length - 1 && lineIdx === headlineWords.length - 1 ? (
                          <span className="gradient-violet">{word}</span>
                        ) : (
                          word
                        )}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_PREMIUM, delay: 1.2 }}
              className="text-fog text-lg md:text-xl leading-relaxed max-w-xl mb-10"
            >
              {HERO.subhead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_PREMIUM, delay: 1.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton href={HERO.primaryCta.href} className="btn-primary">
                {HERO.primaryCta.label}
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <Link href={HERO.secondaryCta.href} className="btn-secondary">
                <Play className="w-3.5 h-3.5 fill-current" />
                {HERO.secondaryCta.label}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
              className="mt-14 flex items-center gap-6 text-xs font-mono text-fog"
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-acid" />
                <span>SOC 2 TYPE II</span>
              </div>
              <div className="w-px h-3 bg-white/10" />
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-acid" />
                <span>HIPAA ELIGIBLE</span>
              </div>
              <div className="w-px h-3 bg-white/10" />
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-acid" />
                <span>GDPR READY</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE_PREMIUM, delay: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-fog">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-fog to-transparent"
        />
      </motion.div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative aspect-square max-w-md mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute w-full h-full"
        >
          <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
          <div className="absolute inset-[10%] rounded-full border border-white/[0.06]" />
          <div className="absolute inset-[20%] rounded-full border border-white/[0.04]" />
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #C5A4FF, #7C5CFF 40%, #4DA8FF 70%, #1A1A1F)',
            boxShadow: '0 0 80px rgba(124, 92, 255, 0.5), inset -20px -20px 60px rgba(8, 8, 11, 0.4)',
          }}
        >
          <div className="absolute inset-0 rounded-full mix-blend-overlay opacity-30"
            style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </motion.div>

        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20 + i * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute w-full h-full"
            style={{ transformOrigin: 'center' }}
          >
            <motion.div
              className="absolute w-2 h-2 rounded-full"
              style={{
                top: `${15 + i * 5}%`,
                left: '50%',
                background: i === 0 ? '#C5FF4A' : i === 1 ? '#4DA8FF' : '#7C5CFF',
                boxShadow: `0 0 12px currentColor`,
                color: i === 0 ? '#C5FF4A' : i === 1 ? '#4DA8FF' : '#7C5CFF',
              }}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute -bottom-4 -left-4 md:-left-12 glass rounded-2xl p-4 max-w-[240px]"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-acid animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-acid">Agent active</span>
        </div>
        <div className="font-mono text-xs text-smoke leading-relaxed">
          <div className="text-fog">{'>'} Analyzing 47 leads...</div>
          <div className="text-fog">{'>'} Drafting outreach...</div>
          <div className="text-smoke">
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ▊
            </motion.span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute -top-4 -right-4 md:-right-8 glass rounded-2xl p-4"
      >
        <div className="text-[10px] font-mono uppercase tracking-widest text-fog mb-1">Tasks today</div>
        <div className="font-display text-2xl font-semibold text-smoke">847</div>
        <div className="text-xs text-acid">+24% vs yesterday</div>
      </motion.div>
    </div>
  );
}
