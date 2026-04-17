'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail } from 'lucide-react';
import { useState, useRef } from 'react';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Process', href: '#process' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLDivElement>(null);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      padding: '1rem 0',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
      background: 'rgba(18,20,22,0.8)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '2rem',
      }}>
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontFamily: 'var(--font-manrope)',
            fontWeight: 800,
            fontSize: '1.1rem',
            letterSpacing: '-0.03em',
            textDecoration: 'none',
            color: 'var(--on-surface)',
            flexShrink: 0,
          }}
        >
          AANAND<span style={{ color: 'var(--primary)' }}>.</span>
        </motion.a>

        {/* Desktop Nav Links */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '9999px',
          padding: '0.4rem',
          border: '1px solid rgba(255,255,255,0.06)',
        }} className="desktop-nav">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                textDecoration: 'none',
                color: 'var(--on-surface-variant)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '0.5rem 1.2rem',
                borderRadius: '9999px',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(182,196,255,0.1)';
                (e.currentTarget as HTMLElement).style.color = 'var(--primary)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = 'var(--on-surface-variant)';
              }}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Desktop Social Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-social">
          <a
            href="https://github.com/Aanandkrishnan01"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--on-surface-variant)', transition: 'color 0.2s', padding: '0.4rem', display: 'flex' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--primary)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--on-surface-variant)'}
          >
            <GithubIcon />
          </a>
          <a
            href="https://linkedin.com/in/aanand-krishnan-2430a9327"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--on-surface-variant)', transition: 'color 0.2s', padding: '0.4rem', display: 'flex' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--primary)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--on-surface-variant)'}
          >
            <LinkedinIcon />
          </a>
        </div>

        {/* Mobile Toggle — anchors the dropdown */}
        <div ref={toggleRef} style={{ position: 'relative' }} className="mobile-toggle">
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--on-surface)',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '0.6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Dropdown anchored to the toggle button */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 0.75rem)',
                  right: 0,
                  minWidth: '180px',
                  background: 'rgba(26,28,30,0.98)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '1rem',
                  padding: '0.5rem',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  zIndex: 100,
                }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    style={{
                      display: 'block',
                      padding: '0.65rem 1rem',
                      textDecoration: 'none',
                      color: 'var(--on-surface-variant)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      borderRadius: '0.6rem',
                      transition: 'background 0.15s, color 0.15s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.background = 'rgba(182,196,255,0.1)';
                      (e.currentTarget as HTMLElement).style.color = 'var(--primary)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                      (e.currentTarget as HTMLElement).style.color = 'var(--on-surface-variant)';
                    }}
                  >
                    {link.name}
                  </a>
                ))}
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '0.5rem 0' }} />
                <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                  <a href="https://github.com/Aanandkrishnan01" target="_blank" rel="noopener noreferrer"
                    style={{ color: 'var(--on-surface-variant)', display: 'flex', padding: '0.25rem' }}>
                    <GithubIcon />
                  </a>
                  <a href="https://linkedin.com/in/aanand-krishnan-2430a9327" target="_blank" rel="noopener noreferrer"
                    style={{ color: 'var(--on-surface-variant)', display: 'flex', padding: '0.25rem' }}>
                    <LinkedinIcon />
                  </a>
                  <a href="mailto:aanandkrishnan399@gmail.com"
                    style={{ color: 'var(--on-surface-variant)', display: 'flex', padding: '0.25rem' }}>
                    <Mail size={18} />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .desktop-nav { display: none; }
        .desktop-social { display: none; }
        .mobile-toggle { display: block; }
        @media (min-width: 768px) {
          .desktop-nav { display: flex; }
          .desktop-social { display: flex; }
          .mobile-toggle { display: none; }
        }
      `}</style>
    </nav>
  );
}
