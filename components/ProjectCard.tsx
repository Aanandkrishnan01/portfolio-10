'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  index: number;
  link?: string;
}

export default function ProjectCard({ title, category, description, image, tags, index, link }: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2.5rem',
        alignItems: 'center',
        marginBottom: '5rem',
      }}
      className="project-card-grid"
    >
      {/* Image side */}
      <div
        style={{
          order: isEven ? 1 : 2,
          position: 'relative',
          aspectRatio: '4/3',
          borderRadius: '1.5rem',
          overflow: 'hidden',
          backgroundColor: 'var(--surface-container)',
          flexShrink: 0,
        }}
        className="project-image-wrap"
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ transition: 'transform 0.6s ease' }}
        />
        {/* subtle overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(18,20,22,0.3) 0%, transparent 60%)',
        }} />
      </div>

      {/* Content side */}
      <div
        style={{ order: isEven ? 2 : 1 }}
        className="project-content-wrap"
      >
        <span style={{
          display: 'inline-block',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--primary)',
          marginBottom: '0.75rem',
          opacity: 0.9,
        }}>
          {category}
        </span>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-manrope)',
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: 'var(--on-surface)',
          }}>
            {title}
          </h3>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '50%',
                background: 'rgba(182,196,255,0.1)',
                color: 'var(--primary)',
                border: '1px solid rgba(182,196,255,0.2)',
                transition: 'background 0.2s, transform 0.2s',
                flexShrink: 0,
                marginTop: '0.2rem',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(182,196,255,0.2)';
                (e.currentTarget as HTMLElement).style.transform = 'rotate(45deg)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(182,196,255,0.1)';
                (e.currentTarget as HTMLElement).style.transform = 'rotate(0deg)';
              }}
            >
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>

        <div style={{
          width: '2.5rem',
          height: '2px',
          background: 'var(--primary)',
          opacity: 0.4,
          borderRadius: '9999px',
          marginBottom: '1.25rem',
        }} />

        <p style={{
          fontSize: '0.95rem',
          lineHeight: 1.7,
          color: 'var(--on-surface-variant)',
          marginBottom: '1.75rem',
        }}>
          {description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {tags.map(tag => (
            <span
              key={tag}
              style={{
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--on-surface-variant)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 700px) {
          .project-card-grid {
            grid-template-columns: 1fr !important;
          }
          .project-image-wrap {
            order: 1 !important;
          }
          .project-content-wrap {
            order: 2 !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
