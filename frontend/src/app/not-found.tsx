import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.container}>
      <h1 className={styles.errorCode}>404</h1>
      <h2 className={styles.title}>The Table Doesn't Exist</h2>
      <p className={styles.message}>
        We couldn't seem to locate the specific reservation or page you were seeking.
        It may have been organically relocated, or the URL might be incorrect. Let our maître d' guide you back to safety.
      </p>
      
      <div className={styles.actions}>
        <Link href="/" className={styles.primaryButton}>
          Return Home
        </Link>
        <Link href="/menu" className={styles.secondaryButton}>
          View the Menu
        </Link>
      </div>
    </main>
  );
}
