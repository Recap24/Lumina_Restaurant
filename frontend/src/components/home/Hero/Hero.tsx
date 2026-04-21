"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background Image Setup */}
      <div className={styles.background}>
        <Image
          src="/images/hero.png"
          alt="Lumina Upscale Restaurant Interior"
          fill
          priority
          style={{ objectFit: 'cover' }}
          quality={100}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Fine Dining Elevated
        </motion.p>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Culinary Art <br /> Meets Ambiance
        </motion.h1>

        <motion.p
          className={styles.description}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Immerse yourself in a world of extraordinary flavors. Our award-winning
          chefs craft seasonal menus that celebrate local purveyors and modern techniques.
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link href="/reservation" className={styles.primaryBtn}>
            Book a Table
          </Link>
          <Link href="/menu" className={styles.secondaryBtn}>
            View Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
