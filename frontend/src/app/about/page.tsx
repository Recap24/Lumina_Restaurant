import { BrandStory } from '@/components/about/BrandStory';
import { ChefProfiles } from '@/components/about/ChefProfiles';
import styles from './page.module.css';

export const metadata = {
  title: 'About Us | Lumina Fine Dining',
  description: 'Discover the culinary philosophy and executive craftsmen behind Lumina.',
};

export default function AboutPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>Our Legacy</p>
          <h1 className={styles.title}>About Lumina</h1>
        </div>
      </section>

      {/* Narrative & Generative Aesthetics */}
      <BrandStory />

      {/* Headshots & Profiles */}
      <ChefProfiles />
    </main>
  );
}
