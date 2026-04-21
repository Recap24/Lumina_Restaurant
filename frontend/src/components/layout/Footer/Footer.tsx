import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';
import { FooterNewsletter } from './FooterNewsletter';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div>
            <Link href="/" className={styles.logo}>
              Lumina
            </Link>
            <p className={styles.description}>
              Where culinary art meets unforgettable ambiance. Experience fine dining elevated with seasonal, locally-sourced ingredients.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className={styles.columnTitle}>Explore</h3>
            <ul className={styles.linkList} role="list">
              <li><Link href="/menu" className={styles.link}>Our Menu</Link></li>
              <li><Link href="/about" className={styles.link}>Our Story</Link></li>
              <li><Link href="/gallery" className={styles.link}>Gallery</Link></li>
              <li><Link href="/events" className={styles.link}>Events & Experiences</Link></li>
              <li><Link href="/reservation" className={styles.link}>Book a Table</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={styles.columnTitle}>Contact</h3>
            <address className={styles.address}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>123 Culinary Avenue<br />Gourmet District, NY 10001</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px' }}>
                <Phone size={18} />
                <a href="tel:+12125550199" className={styles.link}>(212) 555-0199</a>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Mail size={18} />
                <a href="mailto:hello@luminarestaurant.com" className={styles.link}>hello@lumina.com</a>
              </div>
            </address>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className={styles.columnTitle}>Newsletter</h3>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              Subscribe to receive exclusive invitations and seasonal updates.
            </p>
            <FooterNewsletter />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p>&copy; {currentYear} Lumina Restaurant. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
            <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
            <Link href="/terms" className={styles.link}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
