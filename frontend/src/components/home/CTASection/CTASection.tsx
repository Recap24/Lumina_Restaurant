import Link from 'next/link';
import styles from './CTASection.module.css';

export function CTASection() {
  return (
    <section className={styles.section}>
      <div className={styles.accentOverlay} />
      <div className={`container ${styles.content}`}>
        <h2 className={styles.title}>Reserve Your Table</h2>
        <p className={styles.description}>
          Join us for an unforgettable evening. Whether it's a romantic dinner, a casual brunch, or a private event, our doors are open for you.
        </p>
        <div className={styles.actions}>
          <Link href="/reservation" className={styles.primaryBtn}>
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}
