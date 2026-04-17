'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Scene from '@/components/Scene';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import { Mail, ArrowRight, Layout, Cpu, Database } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const projects = [
  {
    title: "The Gem",
    category: "E-Commerce Architecture",
    description: "A high-end luxury e-commerce platform built with Next.js and Stripe, focusing on smooth transitions and a premium shopping experience.",
    image: "/project1.jpg",
    tags: ["Next.js", "Stripe", "Framer Motion", "Three.js"],
    link: "https://github.com/Aanandkrishnan01/the-gem-ecommerce-app",
  },
  {
    title: "Question Paper Gen",
    category: "AI Logic & Backend",
    description: "An automated system for generating academic question papers using AI, with complex logic for difficulty balancing and topic coverage.",
    image: "/project2.png",
    tags: ["Node.js", "MongoDB", "React", "REST API"],
    link: "https://github.com/Aanandkrishnan01/question-paper-genrator",
  },
  {
    title: "TrackVision",
    category: "Computer Vision & AI",
    description: "Advanced person tracking system that identifies individuals and summarises their actions throughout a video using YOLOv8, DeepSort, ArcFace, OSNet ReID and SlowFast.",
    image: "/project3.jpg",
    tags: ["YOLOv8", "DeepSort", "ArcFace", "SlowFast", "Python"],
    link: "https://github.com/Akshayvs-Tech/Miniproject",
  },
];

const skills = [
  { name: 'Frontend', icon: <Layout size={22} />, items: ['React / Next.js', 'TypeScript', 'Framer Motion', 'Vanilla CSS'] },
  { name: 'Backend', icon: <Cpu size={22} />, items: ['Node.js / Express', 'FastAPI / Python', 'RESTful APIs', 'GraphQL'] },
  { name: 'Storage', icon: <Database size={22} />, items: ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase'] },
];

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', position: 'relative' }}>
      <Scene />
      <Navbar />

      {/* ─── HERO ─── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '5rem' }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2.5rem',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
        }} className="hero-grid">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{
              display: 'block',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--primary)',
              opacity: 0.8,
              marginBottom: '1.25rem',
            }}>
              Aanand Krishnan / Full Stack Developer
            </span>

            <h1 style={{
              fontFamily: 'var(--font-manrope)',
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: '-0.04em',
              marginBottom: '1.75rem',
              color: 'var(--on-surface)',
            }}>
              Crafting{' '}
              <span style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontStyle: 'italic',
              }}>Digital</span>
              <br />Ecosystems.
            </h1>

            <p style={{
              fontSize: '1rem',
              lineHeight: 1.7,
              color: 'var(--on-surface-variant)',
              maxWidth: '28rem',
              marginBottom: '2.5rem',
            }}>
              Building architectural precision into every pixel of the modern web.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.85rem 2rem',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)',
                color: '#0a0c10',
              }}
            >
              Projects <ArrowRight size={16} />
            </motion.button>
          </motion.div>

          {/* Right: photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div style={{ position: 'relative', width: '100%', maxWidth: '22rem' }}>
              {/* glow rings */}
              <div style={{
                position: 'absolute',
                inset: '-1.5rem',
                borderRadius: '50%',
                border: '1px solid rgba(182,196,255,0.12)',
                animation: 'spin-slow 12s linear infinite',
              }} />
              <div style={{
                position: 'absolute',
                inset: '-3rem',
                borderRadius: '50%',
                border: '1px solid rgba(182,196,255,0.06)',
              }} />

              {/* photo container */}
              <div style={{
                width: '100%',
                aspectRatio: '3/4',
                borderRadius: '1.75rem',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'var(--surface-container)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
                position: 'relative',
              }}>
                <img
                  src="/profile.jpg"
                  alt="Aanand Krishnan"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                  }}
                />
                {/* subtle gradient at bottom */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '35%',
                  background: 'linear-gradient(to top, rgba(18,20,22,0.6), transparent)',
                }} />
                {/* name badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '1.25rem',
                  left: '1.25rem',
                  right: '1.25rem',
                  background: 'rgba(18,20,22,0.7)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '0.75rem',
                  padding: '0.75rem 1rem',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--on-surface)' }}>Aanand Krishnan</div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--primary)', marginTop: '0.2rem' }}>Full Stack Developer</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── WORK ─── */}
      <section id="work" style={{ padding: '6rem 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2.5rem' }}>
          <div style={{ marginBottom: '4rem' }}>
            <SectionHeading subtitle="Selected Works" title="Projects that define standard excellence." />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPERTISE ─── */}
      <section id="expertise" style={{ padding: '6rem 0', backgroundColor: 'var(--surface-low)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2.5rem' }}>
          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 18rem', maxWidth: '22rem' }}>
              <SectionHeading subtitle="Expertise" title="Technical Precision." />
              <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--on-surface-variant)', marginTop: '1rem' }}>
                Full-stack mastery focused on high-performance architectures and scalable modular systems.
              </p>
            </div>
            <div style={{ flex: '2 1 28rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: '1.25rem' }}>
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  style={{
                    padding: '2rem',
                    backgroundColor: 'var(--surface-container)',
                    borderRadius: '1.25rem',
                    border: '1px solid rgba(255,255,255,0.05)',
                    transition: 'box-shadow 0.3s',
                  }}
                >
                  <div style={{ color: 'var(--primary)', marginBottom: '1.25rem' }}>{skill.icon}</div>
                  <h3 style={{
                    fontFamily: 'var(--font-manrope)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    marginBottom: '1.25rem',
                    color: 'var(--on-surface)',
                  }}>{skill.name}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {skill.items.map((item, i) => (
                      <div key={i} style={{
                        fontSize: '0.875rem',
                        color: 'var(--on-surface-variant)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingBottom: i < skill.items.length - 1 ? '0.75rem' : 0,
                        borderBottom: i < skill.items.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                      }}>
                        {item}
                        <ArrowRight size={12} style={{ opacity: 0.25, flexShrink: 0 }} />
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── JOURNEY ─── */}
      <section id="process" style={{ padding: '6rem 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2.5rem' }}>
          <SectionHeading subtitle="Trajectory" title="Career Journey." />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '3rem' }} className="journey-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              {[
                {
                  year: 'Jun – Jul 2025',
                  company: 'PACELAB',
                  description: 'Developing enterprise-grade web applications focusing on React-based architectures and performance optimization.',
                  active: true,
                },
                {
                  year: 'May – Jun 2024',
                  company: 'KELTRON',
                  description: 'Explored hardware-software integration, focusing on micro-controllers and industrial applications.',
                  active: false,
                },
              ].map(exp => (
                <div key={exp.company}>
                  <span style={{
                    display: 'block',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: exp.active ? 'var(--primary)' : 'var(--on-surface-variant)',
                    marginBottom: '0.5rem',
                  }}>{exp.year}</span>
                  <h3 style={{
                    fontFamily: 'var(--font-manrope)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    marginBottom: '0.75rem',
                    color: 'var(--on-surface)',
                  }}>{exp.company}</h3>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--on-surface-variant)', maxWidth: '24rem' }}>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
            <div style={{
              backgroundColor: 'var(--surface-high)',
              borderRadius: '1.5rem',
              padding: '2.5rem',
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '16rem',
            }}>
              <p style={{
                fontFamily: 'var(--font-manrope)',
                fontSize: '1.25rem',
                fontWeight: 700,
                lineHeight: 1.5,
                color: 'var(--on-surface)',
              }}>
                &ldquo;Driven by the pursuit of code as a form of curated art.&rdquo;
              </p>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>
                  Building in public, one commit at a time.
                </p>
                <a
                  href="https://github.com/Aanandkrishnan01"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: 'var(--primary)',
                    textDecoration: 'none',
                  }}
                >
                  VIEW GITHUB <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" style={{ padding: '6rem 0 8rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2.5rem' }}>
          <div style={{
            background: 'rgba(18,20,22,0.6)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: '2rem',
            border: '1px solid rgba(255,255,255,0.07)',
            padding: '3rem 1.5rem',
            textAlign: 'center',
            overflow: 'hidden',
          }}>
            <SectionHeading align="center" title="Initiate Contact." subtitle="Contact" />
            <motion.a
              href="mailto:aanandkrishnan399@gmail.com"
              whileHover={{ scale: 1.02 }}
              style={{
                display: 'block',
                fontFamily: 'var(--font-manrope)',
                fontSize: 'clamp(1rem, 4.5vw, 2.6rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textDecoration: 'none',
                marginTop: '1.5rem',
                marginBottom: '3rem',
                wordBreak: 'break-all',
                overflowWrap: 'break-word',
                maxWidth: '100%',
              }}
            >
              aanandkrishnan399@gmail.com
            </motion.a>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
              {[
                { icon: <GithubIcon size={18} />, label: 'GitHub', href: 'https://github.com/Aanandkrishnan01' },
                { icon: <LinkedinIcon size={18} />, label: 'LinkedIn', href: 'https://linkedin.com/in/aanand-krishnan-2430a9327' },
                { icon: <Mail size={18} />, label: 'Email', href: 'mailto:aanandkrishnan399@gmail.com' },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: 'var(--on-surface-variant)',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--primary)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--on-surface-variant)'}
                >
                  {item.icon} {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ padding: '2.5rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', opacity: 0.35 }}>
          © 2026 Aanand Krishnan — Digital Architect
        </p>
      </footer>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .journey-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
