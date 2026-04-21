"use client";

import { useState } from 'react';
import styles from './ContactForm.module.css';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
      const res = await fetch(`${apiUrl}/contact/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSuccess(false), 5000);
      } else {
        console.error("Failed to submit form");
      }
    } catch (error) {
      console.error("Network error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.title}>Send an Inquiry</h2>
      <p className={styles.subtitle}>We'd love to hear from you. Fill out the form below and we'll get back to you shortly.</p>

      {success && (
        <div style={{ padding: 'var(--space-4)', backgroundColor: 'hsla(152, 60%, 42%, 0.1)', color: 'var(--color-success)', border: '1px solid var(--color-success)', borderRadius: 'var(--radius-sm)', marginBottom: 'var(--space-6)' }}>
          Your message has been successfully sent! Our team will review it.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>Full Name</label>
          <input type="text" id="name" name="name" className={styles.input} required placeholder="Jane Doe" />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input type="email" id="email" name="email" className={styles.input} required placeholder="jane@example.com" />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="subject" className={styles.label}>Inquiry Type</label>
          <select id="subject" name="subject" className={styles.select} required>
            <option value="reservation">Private Event / Large Reservation</option>
            <option value="feedback">Dining Feedback</option>
            <option value="careers">Careers</option>
            <option value="general">General Question</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>Message</label>
          <textarea id="message" name="message" className={styles.textarea} required placeholder="How can we help you?"></textarea>
        </div>

        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? 'Sending Request...' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}
