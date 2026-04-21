"use client";

import Image from 'next/image';
import { motion } from 'motion/react';
import styles from './ChefProfiles.module.css';

const CHEFS = [
  {
    id: 1,
    name: "Isabella Rossi",
    role: "Founder & CEO",
    bio: "Visionary behind Lumina. Isabella's commitment to sourcing and atmospheric excellence has redefined the metropolitan fine dining landscape since 2012.",
    image: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    name: "Alexander Vance",
    role: "Executive Chef",
    bio: "With over 15 years in Michelin-starred kitchens across Paris and Tokyo, Alexander brings an unparalleled rigor to Lumina's culinary identity.",
    image: "https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    name: "Sofia Laurent",
    role: "Head Sommelier",
    bio: "Sofia curates our 500-bottle cellar, weaving narratives through vintages and ensuring every dish finds its perfect liquid counterpart.",
    image: "https://images.pexels.com/photos/1619488/pexels-photo-1619488.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    name: "Marcus Chen",
    role: "Chef de Cuisine",
    bio: "A master of modern techniques. Marcus leads the nightly brigade, ensuring every plate leaves the pass as an uncompromising work of art.",
    image: "https://images.pexels.com/photos/2102934/pexels-photo-2102934.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

export function ChefProfiles() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.subtitle}>The Masters Behind The Fire</p>
          <h2 className={styles.title}>Our Culinary Team</h2>
        </div>

        <div className={styles.grid}>
          {CHEFS.map((chef, index) => (
            <motion.div 
              key={chef.id}
              className={styles.profileCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className={styles.imageWrapper}>
                {chef.image ? (
                  <Image 
                    src={chef.image}
                    alt={chef.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 200px"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-neutral-200)', color: 'var(--color-neutral-500)' }}>
                    Portrait
                  </div>
                )}
              </div>
              
              <h3 className={styles.name}>{chef.name}</h3>
              <p className={styles.role}>{chef.role}</p>
              <p className={styles.bio}>{chef.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
