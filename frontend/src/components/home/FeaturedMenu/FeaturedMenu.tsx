import Image from 'next/image';
import Link from 'next/link';
import styles from './FeaturedMenu.module.css';

// Using standard fetch type matching our architecture structure
type MenuItem = {
  id: string;
  category_name: string;
  name: string;
  description: string;
  price: string;
  image: string | null;
  is_vegan: boolean;
  is_vegetarian: boolean;
  is_gluten_free: boolean;
};

// Fallback mock data in case backend is down or empty during development
const mockFeaturedItems: MenuItem[] = [
  {
    id: '1',
    category_name: 'Main Course',
    name: 'Truffle Risotto',
    description: 'Creamy arborio rice with wild mushrooms, black truffle shavings, and aged parmesan.',
    price: '28.00',
    image: 'https://images.pexels.com/photos/5638527/pexels-photo-5638527.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_vegan: false,
    is_vegetarian: true,
    is_gluten_free: true
  },
  {
    id: '2',
    category_name: 'Seafood',
    name: 'Pan-Seared Scallops',
    description: 'Diver scallops served over a smooth cauliflower purée with brown butter caper sauce.',
    price: '34.50',
    image: 'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_vegan: false,
    is_vegetarian: false,
    is_gluten_free: true
  },
  {
    id: '3',
    category_name: 'Dessert',
    name: 'Dark Chocolate Ganache',
    description: 'Rich dark chocolate infused with espresso, accompanied by raspberry coulis.',
    price: '14.00',
    image: 'https://images.pexels.com/photos/4110101/pexels-photo-4110101.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_vegan: true,
    is_vegetarian: true,
    is_gluten_free: true
  }
];

async function getFeaturedItems(): Promise<MenuItem[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/menu/items/?is_featured=True`, {
      next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!res.ok) throw new Error('Failed to fetch data');
    const json = await res.json();

    if (json.data && json.data.length > 0) {
      return json.data.map((item: any) => ({
        ...item,
        image: item.image || mockFeaturedItems.find(m => m.name === item.name)?.image || 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=800'
      }));
    }
  } catch (error) {
    console.error("API Fetch Error - Falling back to mock data:", error);
  }
  return mockFeaturedItems;
}

export async function FeaturedMenu() {
  const items = await getFeaturedItems();

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.subtitle}>Chef's Selection</p>
          <h2 className={styles.title}>Featured Signatures</h2>
        </div>

        <div className={styles.grid}>
          {items.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-neutral-200)', color: 'var(--color-neutral-500)' }}>
                    Item Image Placeholder
                  </div>
                )}
              </div>
              <div className={styles.content}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <span className={styles.price}>${item.price}</span>
                </div>
                <p className={styles.description}>{item.description}</p>
                <div className={styles.tags}>
                  {(item.is_vegan || item.is_vegetarian) && (
                    <span className={`${styles.tag} ${styles.tagVegan}`}>
                      {item.is_vegan ? 'Vegan' : 'Vegetarian'}
                    </span>
                  )}
                  {item.is_gluten_free && (
                    <span className={`${styles.tag} ${styles.tagGluten}`}>
                      Gluten-Free
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-12)' }}>
          <Link href="/menu" className="btn" style={{
            display: 'inline-block', border: '1px solid var(--color-primary-500)',
            padding: 'var(--space-3) var(--space-8)', borderRadius: 'var(--radius-sm)',
            color: 'var(--color-primary-600)', fontWeight: 'bold'
          }}>
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
