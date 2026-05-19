'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  return (
    <section className="pt-40 pb-24">
      <div className="container-premium max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow mb-6 inline-flex">Legal</span>
          <h1 className="font-display text-display-md font-semibold text-smoke mb-3 tracking-tight">
            {title}
          </h1>
          <p className="text-fog text-sm font-mono mb-12">Last updated: {lastUpdated}</p>

          <div className="prose-legal space-y-6 text-fog leading-relaxed">
            {children}
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .prose-legal h2 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          color: rgb(232 232 236);
          margin-top: 3rem;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }
        .prose-legal h3 {
          font-family: var(--font-display);
          font-size: 1.125rem;
          font-weight: 500;
          color: rgb(232 232 236);
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .prose-legal a {
          color: rgb(124 92 255);
          text-decoration: underline;
          text-underline-offset: 4px;
        }
      `}</style>
    </section>
  );
}
