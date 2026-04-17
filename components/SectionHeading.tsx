'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'right' | 'center';
}

export default function SectionHeading({ title, subtitle, align = 'left' }: SectionHeadingProps) {
  return (
    <div className="section-heading-container" style={{ marginBottom: '2.5rem', textAlign: align }}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, x: align === 'right' ? 20 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-label"
          style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'block' }}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-display font-bold tracking-tighter"
        style={{ maxWidth: '60rem', margin: align === 'center' ? '0 auto' : align === 'right' ? '0 0 0 auto' : '0 auto 0 0' }}
      >
        {title}
      </motion.h2>
    </div>
  );
}
