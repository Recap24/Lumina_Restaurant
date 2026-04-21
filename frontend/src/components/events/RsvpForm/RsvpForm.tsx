"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import styles from './RsvpForm.module.css';

export function RsvpForm() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000); // Mock network delay
  };

  if (success) {
    return (
      <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className={styles.successMessage}>
        ✓ RSVP Successfully Submitted! We will see you soon.
      </motion.div>
    );
  }

  return (
    <div className={styles.rsvpForm}>
      <h4 className={styles.formTitle}>Reserve Your Spot</h4>
      <form onSubmit={handleSubmit}>
        <input required type="text" placeholder="Full Name" className={styles.input} />
        <input required type="email" placeholder="Email Address" className={styles.input} />
        <select className={styles.input}>
          <option>1 Guest</option>
          <option>2 Guests</option>
          <option>3 Guests</option>
          <option>4 Guests</option>
        </select>
        <button type="submit" className={styles.btn} disabled={loading}>
          {loading ? "Processing..." : "Confirm RSVP"}
        </button>
      </form>
    </div>
  );
}
