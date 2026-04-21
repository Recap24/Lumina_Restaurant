"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import styles from './NewsletterForm.module.css';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
      const res = await fetch(`${apiUrl}/newsletter/subscribe/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        // Backend actively intercepts duplicate e-mails based on model unique=True hook!
        const data = await res.json();
        setStatus('error');
        if (data.email && data.email[0].includes('unique')) {
          setErrorMessage("You're already on the list!");
        } else {
          setErrorMessage("Something went wrong. Please try again.");
        }
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage("Network error. Could not connect to Lumina servers.");
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Join Our Inner Circle</h3>
      <p className={styles.description}>Subscribe to receive exclusive invitations to private events and seasonal tasting menus.</p>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputWrapper}>
          <input 
            type="email" 
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') setStatus('idle');
            }}
            placeholder="Enter your email address"
            className={styles.input}
            required
            disabled={status === 'loading' || status === 'success'}
          />
        </div>
        
        <button 
          type="submit" 
          className={styles.button}
          disabled={status === 'loading' || status === 'success'}
        >
          {status === 'loading' ? 'Joining...' : status === 'success' ? 'Welcome!' : 'Subscribe'}
        </button>
      </form>

      {/* Visual Feedback States */}
      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`${styles.message} ${styles.success}`}
          >
            Thank you! Your email has been securely added to our VIP roster.
          </motion.div>
        )}
        
        {status === 'error' && (
          <motion.div 
            key="error"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`${styles.message} ${styles.error}`}
          >
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
