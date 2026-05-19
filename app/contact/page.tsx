'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, Mail, MessageSquare, Building } from 'lucide-react';
import AuroraBackground from '@/components/shared/AuroraBackground';
import { fadeUp, staggerContainer } from '@/lib/motion';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative pt-40 pb-24 overflow-hidden">
        <AuroraBackground intensity="subtle" />

        <div className="container-premium relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start"
          >
            <div>
              <motion.span variants={fadeUp} className="eyebrow mb-6 inline-flex">Contact</motion.span>
              <motion.h1
                variants={fadeUp}
                className="font-display text-display-lg font-semibold text-smoke mb-6 max-w-xl text-balance leading-[1.05]"
              >
                Let&apos;s get in touch.
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-fog text-lg leading-relaxed mb-12 max-w-md"
              >
                Sales questions, partnership ideas, or technical deep dives. We reply in hours, not days.
              </motion.p>

              <motion.div variants={fadeUp} className="space-y-5">
                <ContactMethod
                  icon={Mail}
                  label="Email"
                  value="hello@nebula-os.com"
                  href="mailto:hello@nebula-os.com"
                />
                <ContactMethod
                  icon={MessageSquare}
                  label="Sales"
                  value="sales@nebula-os.com"
                  href="mailto:sales@nebula-os.com"
                />
                <ContactMethod
                  icon={Building}
                  label="Office"
                  value="548 Market St, San Francisco, CA 94104"
                />
              </motion.div>
            </div>

            <motion.div variants={fadeUp} className="glass-strong rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-acid/10 border border-acid/30 mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-acid" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-smoke mb-2">Message received.</h3>
                  <p className="text-fog">We&apos;ll get back to you within 4 hours.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <FormField label="Name" name="name" required />
                  <FormField label="Email" name="email" type="email" required />
                  <FormField label="Company" name="company" />
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-fog mb-2">
                      Message <span className="text-violet">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full bg-charcoal border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-smoke placeholder:text-fog focus:outline-none focus:border-violet transition-colors resize-none"
                      placeholder="Tell us what you're building..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    Send message
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function ContactMethod({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Wrapper = href ? 'a' : 'div';
  return (
    <Wrapper
      href={href}
      className="flex items-center gap-4 group"
    >
      <div className="w-11 h-11 rounded-lg glass flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-violet" strokeWidth={1.5} />
      </div>
      <div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-fog mb-0.5">{label}</div>
        <div className={`text-sm text-smoke ${href ? 'group-hover:text-violet transition-colors' : ''}`}>
          {value}
        </div>
      </div>
    </Wrapper>
  );
}

function FormField({
  label,
  name,
  type = 'text',
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-widest text-fog mb-2">
        {label} {required && <span className="text-violet">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-charcoal border border-white/[0.08] rounded-lg px-4 py-3 text-sm text-smoke placeholder:text-fog focus:outline-none focus:border-violet transition-colors"
      />
    </div>
  );
}
