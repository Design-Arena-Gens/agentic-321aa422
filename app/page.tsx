"use client";

import { useMemo, useState } from 'react';

const greetings = [
  'Hello there!',
  'Welcome aboard.',
  'Good to see you.',
  'Ready to create something amazing?',
  'Hi! Let’s build the future.'
];

export default function Home() {
  const [activeGreeting, setActiveGreeting] = useState(0);

  const nextGreeting = () => {
    setActiveGreeting((current) => (current + 1) % greetings.length);
  };

  const dynamicWords = useMemo(
    () => ['imagine', 'design', 'deploy', 'iterate', 'thrive'],
    []
  );

  return (
    <main>
      <section style={styles.hero}>
        <header>
          <p style={styles.pill}>agentic-321aa422</p>
        </header>
        <h1 style={styles.heading}>
          {greetings[activeGreeting]} <span style={styles.highlight}>You&apos;re in.</span>
        </h1>
        <p style={styles.tagline}>
          Spin up ideas, validate them fast, and ship to production without friction. This minimal agent is
          tuned for web-native builders who speak in prototypes, pixels, and deploys.
        </p>
        <div style={styles.ctaRow}>
          <button type="button" style={styles.primaryButton} onClick={nextGreeting}>
            Cycle greeting
          </button>
          <span style={styles.secondary}>
            Next steps: {dynamicWords.map((word, index) => renderWord(word, index, dynamicWords.length))}
          </span>
        </div>
      </section>
    </main>
  );
}

const renderWord = (word: string, index: number, total: number) => (
  <span key={word}>
    <strong>{word}</strong>
    {index < total - 1 ? ' · ' : ''}
  </span>
);

const styles: Record<string, React.CSSProperties> = {
  hero: {
    padding: '3.5rem',
    borderRadius: '1.5rem',
    background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.85), rgba(2, 6, 23, 0.9))',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    boxShadow: '0 30px 60px rgba(15, 23, 42, 0.35)'
  },
  pill: {
    display: 'inline-flex',
    padding: '0.35rem 0.85rem',
    borderRadius: '999px',
    border: '1px solid rgba(148, 163, 184, 0.25)',
    color: 'rgba(226, 232, 240, 0.85)',
    fontSize: '0.75rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '1rem'
  },
  heading: {
    fontSize: 'clamp(2.75rem, 6vw, 4rem)',
    fontWeight: 700,
    margin: 0,
    marginBottom: '1.5rem'
  },
  highlight: {
    color: '#60a5fa'
  },
  tagline: {
    fontSize: '1.125rem',
    lineHeight: 1.7,
    color: 'rgba(226, 232, 240, 0.8)',
    marginBottom: '2.5rem',
    maxWidth: '52ch'
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '1.25rem'
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #3b82f6, #a855f7)',
    border: 'none',
    color: '#f8fafc',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.9rem',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 18px 35px rgba(79, 70, 229, 0.3)'
  },
  secondary: {
    fontSize: '0.95rem',
    color: 'rgba(226, 232, 240, 0.7)'
  }
};
