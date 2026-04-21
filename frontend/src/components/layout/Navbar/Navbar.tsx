"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // For the home page, we want a transparent navbar before scrolling
  const isHomePage = pathname === '/';
  const isTransparent = isHomePage && !isScrolled && !isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`${styles.navbar} ${isTransparent ? styles.transparent : ''}`}>
        <div className={`container ${styles.container}`}>
          <Link href="/" className={styles.logo}>
            Lumina
          </Link>

          <nav className={styles.navLinks} aria-label="Desktop Navigation">
            <Link href="/menu" className={`${styles.link} ${pathname === '/menu' ? styles.active : ''}`} aria-current={pathname === '/menu' ? 'page' : undefined}>Menu</Link>
            <Link href="/about" className={`${styles.link} ${pathname === '/about' ? styles.active : ''}`} aria-current={pathname === '/about' ? 'page' : undefined}>About</Link>
            <Link href="/gallery" className={`${styles.link} ${pathname === '/gallery' ? styles.active : ''}`} aria-current={pathname === '/gallery' ? 'page' : undefined}>Gallery</Link>
            <Link href="/events" className={`${styles.link} ${pathname === '/events' ? styles.active : ''}`} aria-current={pathname === '/events' ? 'page' : undefined}>Events</Link>
            <Link href="/reservation" className={`${styles.link} ${styles.ctaButton}`} aria-current={pathname === '/reservation' ? 'page' : undefined}>
              Reserve
            </Link>
          </nav>

          <button
            className={styles.mobileToggle}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open mobile menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Basic Mobile Menu Overlay Implementation */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile Navigation" style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh',
          backgroundColor: 'var(--surface-primary)', zIndex: 100, display: 'flex',
          flexDirection: 'column', padding: 'var(--space-6)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-8)' }}>
            <Link href="/" className={styles.logo}>Lumina</Link>
            <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close mobile menu" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} />
            </button>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', fontSize: 'var(--text-xl)' }}>
            <Link href="/menu" className={styles.link} style={{ color: 'var(--color-neutral-800)' }}>Menu</Link>
            <Link href="/about" className={styles.link} style={{ color: 'var(--color-neutral-800)' }}>About</Link>
            <Link href="/gallery" className={styles.link} style={{ color: 'var(--color-neutral-800)' }}>Gallery</Link>
            <Link href="/events" className={styles.link} style={{ color: 'var(--color-neutral-800)' }}>Events</Link>
            <Link href="/reservation" className={styles.link} style={{ color: 'var(--color-primary-500)', fontWeight: 'bold' }}>Reserve a Table</Link>
          </nav>
        </div>
      )}
    </>
  );
}
