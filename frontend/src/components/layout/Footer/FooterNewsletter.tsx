"use client";

import { useState } from 'react';
import styles from './Footer.module.css';

export function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || status === 'loading' || status === 'success') return;

    setStatus('loading');
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
      const res = await fetch(`${apiUrl}/newsletter/subscribe/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setEmail('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary-400)', marginTop: 'var(--space-3)' }}>
        ✓ You're on the list!
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.newsletterForm}>
      <input
        type="email"
        value={email}
        onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }}
        placeholder="Your email address"
        className={styles.newsletterInput}
        required
        disabled={status === 'loading'}
        aria-label="Email address for newsletter"
      />
      <button
        type="submit"
        className={styles.newsletterButton}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? '...' : 'Subscribe'}
      </button>
      {status === 'error' && (
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-error)', marginTop: 'var(--space-2)', gridColumn: '1 / -1' }}>
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
