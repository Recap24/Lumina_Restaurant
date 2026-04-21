import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import styles from './page.module.css';

export const metadata = {
  title: 'Visual Gallery | Lumina Fine Dining',
  description: 'Explore the ambiance, culinary art, and elegant events hosted at Lumina.',
};

// Next.js 16 Native fetch caching variables
export const revalidate = 3600;

export default async function GalleryPage() {
  let initialImages = [];

  const MOCK_IMAGES = [
    { id: 1, title: 'Main Dining Room', category: 'interior', image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: true },
    { id: 2, title: 'Wagyu Beef Tartare', category: 'food', image: 'https://images.pexels.com/photos/618491/pexels-photo-618491.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: true },
    { id: 3, title: 'Private Wine Cellar', category: 'interior', image: 'https://images.pexels.com/photos/290316/pexels-photo-290316.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: false },
    { id: 4, title: 'Seared Scallops', category: 'food', image: 'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: false },
    { id: 5, title: 'Corporate Retreat', category: 'events', image: 'https://images.pexels.com/photos/260686/pexels-photo-260686.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: false },
    { id: 6, title: 'Signature Cocktails', category: 'food', image: 'https://images.pexels.com/photos/1189257/pexels-photo-1189257.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: true },
    { id: 7, title: 'Lumina Entrance', category: 'interior', image: 'https://images.pexels.com/photos/4034015/pexels-photo-4034015.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: false },
    { id: 8, title: 'Wedding Reception', category: 'events', image: 'https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=800', is_featured: true },
  ];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/gallery/images/`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const json = await res.json();
      const fetchedImages = json.data || json.results || (Array.isArray(json) ? json : []);
      
      if (fetchedImages.length > 0) {
        initialImages = fetchedImages.map((img: any) => ({
          ...img,
          image: img.image || MOCK_IMAGES.find(m => m.title === img.title)?.image || MOCK_IMAGES[0].image
        }));
      }
    }
  } catch (error) {
    // Silently proceed to mock database injection
  }

  // Auto-Fallback Payload (If Django is empty/unseeded, render gorgeous CSS blocks)
  if (!initialImages || initialImages.length === 0) {
    initialImages = MOCK_IMAGES;
  }

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>Portfolio</p>
          <h1 className={styles.title}>Visual Gallery</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className="container">
          {/* Native Server Injection into Client Component */}
          <GalleryGrid initialImages={initialImages} />
        </div>
      </section>
    </main>
  );
}
