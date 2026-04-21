import { ContactForm } from '@/components/contact/ContactForm';
import { LocationInfo } from '@/components/contact/LocationInfo';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact & Reservations | Lumina Fine Dining',
  description: 'Get in touch to arrange private events, secure reservations, or provide dining feedback.',
};

export default function ContactPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>We're Here For You</p>
          <h1 className={styles.title}>Get In Touch</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={`container ${styles.grid}`}>
          {/* Left Column: Form Output */}
          <ContactForm />
          
          {/* Right Column: Address, Hours, & Maps */}
          <LocationInfo />
        </div>
      </section>
    </main>
  );
}
