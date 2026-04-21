"use client";

import Image from 'next/image';
import { motion } from 'motion/react';
import styles from './BrandStory.module.css';

export function BrandStory() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Side: Generative AI Abstract Image */}
        <motion.div 
          className={styles.imageBlock}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <Image 
            src="/images/about/brand_story.png"
            alt="Lumina Core Kitchen Plating"
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        {/* Right Side: Text Narrative */}
        <motion.div 
          className={styles.textBlock}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className={styles.subtitle}>Our Genesis</p>
          <h2 className={styles.title}>Where Tradition Meets Modernity</h2>
          
          <p className={styles.paragraph}>
            Founded in 2012, <span className={styles.highlight}>Lumina</span> began as an intimate gathering place for those who appreciate the delicate balance of robust flavors and breathtaking atmosphere. Over the past decade, we have evolved into a cornerstone of fine dining, pushing the boundaries of contemporary culinary art.
          </p>

          <p className={styles.paragraph}>
            We believe that every ingredient has a story. Our team works meticulously with local farmers, sustainable fishermen, and artisanal purveyors to ensure that what arrives on your plate is not just food, but a reflection of the earth's purest offerings.
          </p>
          
          <p className={styles.paragraph}>
            At Lumina, dining is not simply a meal—it is a multisensory journey designed to evoke memory, spark conversation, and celebrate the beautiful complexities of taste.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
