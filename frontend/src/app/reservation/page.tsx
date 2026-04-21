import dynamic from 'next/dynamic';
const ReservationWizard = dynamic(() => import('@/components/reservation/ReservationWizard').then(mod => mod.ReservationWizard), {
  loading: () => <div className="p-12 text-center">Loading booking engine...</div>
});
import styles from './page.module.css';

export const metadata = {
  title: 'Book a Table | Lumina Fine Dining',
  description: 'Reserve your dining experience at Lumina easily online.',
};

export default function ReservationPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>Secure Your Experience</p>
          <h1 className={styles.title}>Reservations</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.wizardWrapper}>
            <ReservationWizard />
          </div>
        </div>
      </section>
    </main>
  );
}
