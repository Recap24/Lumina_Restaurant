"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import styles from './ReservationWizard.module.css';

interface TimeSlot {
  time: string;
  available: boolean;
}

export function ReservationWizard() {
  const [step, setStep] = useState(1);

  // Step 1 State: Core Booking Criteria
  const [date, setDate] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [slotError, setSlotError] = useState('');

  // Step 2 State: Guest Profile Data
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Automatically hit the backend Availability Algorithm when target parameters shift
  useEffect(() => {
    if (!date || !partySize) return;

    const fetchAvailability = async () => {
      setIsLoadingSlots(true);
      setSlotError('');
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
        const res = await fetch(`${apiUrl}/reservations/availability/?date=${date}&party_size=${partySize}`);
        if (!res.ok) throw new Error("Failed to load time slots.");
        const data = await res.json();
        setAvailableSlots(data.slots || []);

        // Reset previously selected time if it suddenly becomes mathematically unavailable
        const currentlyAvailable = data.slots.find((s: TimeSlot) => s.time === selectedTime && s.available);
        if (!currentlyAvailable) setSelectedTime('');

      } catch (err) {
        setSlotError('Unable to connect to capacity system. Please try again.');
      } finally {
        setIsLoadingSlots(false);
      }
    };

    fetchAvailability();
  }, [date, partySize, selectedTime]);

  // Handle final Django POST submission
  const finalizeBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
      const payload = {
        customer_name: guestName,
        email: guestEmail,
        phone: guestPhone,
        date: date,
        time: selectedTime,
        party_size: parseInt(partySize),
        special_requests: specialRequests
      };

      const res = await fetch(`${apiUrl}/reservations/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.phone ? errData.phone[0] : "Invalid Request. Please check your inputs.");
      }

      setStep(3); // Advance to Phase 3 Completion
    } catch (err: any) {
      setSubmitError(err.message || 'Network disconnected. Please refresh.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.wizardContainer}>
      <div className={styles.stepHeader}>
        <h3 className={styles.stepTitle}>
          {step === 1 && "Find a Table"}
          {step === 2 && "Guest Details"}
          {step === 3 && "Booking Confirmed"}
        </h3>
        {step < 3 && <span className={styles.stepIndicator}>Step {step} of 2</span>}
      </div>

      <div className={styles.stepContent}>
        <AnimatePresence mode="wait">

          {/* STEP 1: Availability Generation */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                <div className={styles.formGroup} style={{ flex: 1, marginBottom: 0 }}>
                  <label className={styles.label} htmlFor="res-date">Select Date</label>
                  <input
                    id="res-date"
                    type="date"
                    className={styles.input}
                    value={date}
                    aria-required="true"
                    // Prevent booking in the past
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup} style={{ flex: 1, marginBottom: 0 }}>
                  <label className={styles.label} htmlFor="res-party-size">Party Size</label>
                  <select
                    id="res-party-size"
                    className={styles.select}
                    value={partySize}
                    aria-required="true"
                    onChange={(e) => setPartySize(e.target.value)}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {date && (
                <div className={styles.formGroup}>
                  <label className={styles.label}>Available Time Slots</label>
                  <div aria-live="polite">
                    {isLoadingSlots ? (
                      <p style={{ color: 'var(--color-neutral-500)' }}>Calculating table capacity...</p>
                    ) : slotError ? (
                      <p className={styles.errorState}>{slotError}</p>
                    ) : availableSlots.length > 0 ? (
                      <div className={styles.timeGrid} role="radiogroup" aria-label="Available Times">
                        {availableSlots.map(slot => (
                          <button
                            key={slot.time}
                            type="button"
                            role="radio"
                            aria-checked={selectedTime === slot.time}
                            disabled={!slot.available}
                            className={`${styles.timeSlot} ${!slot.available ? styles.timeSlotDisabled : ''} ${selectedTime === slot.time ? styles.timeSlotActive : ''}`}
                            onClick={() => setSelectedTime(slot.time)}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p style={{ color: 'var(--color-neutral-500)' }}>No slots scheduled for this date.</p>
                    )}
                  </div>
                </div>
              )}

              <div className={styles.actionRow}>
                <button
                  className={styles.btnNext}
                  disabled={!date || !selectedTime}
                  onClick={() => setStep(2)}
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Submission Payload Collection */}
          {step === 2 && (
            <motion.form
              key="step2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onSubmit={finalizeBooking}
            >
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="guest-name">Full Name *</label>
                <input id="guest-name" required type="text" className={styles.input} value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="e.g. John Doe" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="guest-email">Email Address *</label>
                <input id="guest-email" required type="email" className={styles.input} value={guestEmail} onChange={e => setGuestEmail(e.target.value)} placeholder="john@example.com" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="guest-phone">Phone Number *</label>
                <input id="guest-phone" required type="tel" className={styles.input} value={guestPhone} aria-describedby="phone-hint" onChange={e => setGuestPhone(e.target.value)} placeholder="+1234567890" />
                <p id="phone-hint" style={{ fontSize: '12px', color: 'var(--color-neutral-500)', marginTop: '4px' }}>Please use valid country code routing formatting.</p>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="guest-requests">Special Requests (Optional)</label>
                <textarea id="guest-requests" className={styles.textarea} value={specialRequests} onChange={e => setSpecialRequests(e.target.value)} placeholder="Allergies, anniversaries, window seating..."></textarea>
              </div>

              {submitError && <p className={styles.errorState}>{submitError}</p>}

              <div className={styles.actionRow}>
                <button type="button" className={styles.btnBack} onClick={() => setStep(1)} disabled={isSubmitting}>
                  Back
                </button>
                <button type="submit" className={styles.btnNext} disabled={isSubmitting || !guestName || !guestEmail || !guestPhone}>
                  {isSubmitting ? <span className={styles.loader}></span> : 'Confirm Booking'}
                </button>
              </div>
            </motion.form>
          )}

          {/* STEP 3: Complete Validation */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className={styles.confirmationBlock}
            >
              <h2 className={styles.confirmationTitle}>Check Your Inbox!</h2>
              <p className={styles.confirmationText}>
                Your reservation for <strong>{partySize}</strong> on <strong>{date}</strong> at <strong>{selectedTime}</strong> has been successfully booked.
                <br /><br />
                We have emailed a confirmation securely to {guestEmail}. We look forward to hosting you at Lumina.
              </p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
