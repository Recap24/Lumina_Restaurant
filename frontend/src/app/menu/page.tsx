import { MenuInteract } from '@/components/menu/MenuInteract';
import styles from './page.module.css';

// Type references
type Category = {
  id: string | number;
  name: string;
  slug: string;
};

type MenuItem = {
  id: string | number;
  category_name: string;
  category_slug: string;
  name: string;
  description: string;
  price: string;
  image: string | null;
  is_vegan: boolean;
  is_vegetarian: boolean;
  is_gluten_free: boolean;
};

// Auto-fallback mock arrays
const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: 'Starters', slug: 'starters' },
  { id: 2, name: 'Main Course', slug: 'main-course' },
  { id: 3, name: 'Seafood', slug: 'seafood' },
  { id: 4, name: 'Desserts', slug: 'desserts' }
];

const MOCK_ITEMS: MenuItem[] = [
  { id: '1', category_slug: 'starters', category_name: 'Starters', name: 'Burrata Bruschetta', description: 'Fresh burrata, heirloom tomatoes, basil, and balsamic reduction on sourdough.', price: '16.00', image: 'https://images.pexels.com/photos/6210747/pexels-photo-6210747.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: true, is_gluten_free: false },
  { id: '2', category_slug: 'starters', category_name: 'Starters', name: 'Wagyu Beef Tartare', description: 'Hand-cut wagyu, cured egg yolk, capers, and toasted brioche.', price: '24.00', image: 'https://images.pexels.com/photos/618491/pexels-photo-618491.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: false, is_gluten_free: false },
  { id: '3', category_slug: 'main-course', category_name: 'Main Course', name: 'Truffle Risotto', description: 'Creamy arborio rice with wild mushrooms and black truffle shavings.', price: '28.00', image: 'https://images.pexels.com/photos/5638527/pexels-photo-5638527.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: true, is_gluten_free: true },
  { id: '4', category_slug: 'main-course', category_name: 'Main Course', name: 'Filet Mignon', description: '8oz prime filet with asparagus, roasted garlic mash, and red wine demi-glace.', price: '52.00', image: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: false, is_gluten_free: true },
  { id: '5', category_slug: 'seafood', category_name: 'Seafood', name: 'Pan-Seared Scallops', description: 'Diver scallops served over a smooth cauliflower purée with brown butter.', price: '34.50', image: 'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: false, is_gluten_free: true },
  { id: '6', category_slug: 'seafood', category_name: 'Seafood', name: 'Miso Glazed Black Cod', description: 'Sustainably sourced black cod with bok choy and ginger-dashi broth.', price: '42.00', image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: false, is_gluten_free: true },
  { id: '7', category_slug: 'desserts', category_name: 'Desserts', name: 'Dark Chocolate Ganache', description: 'Rich dark chocolate infused with espresso, accompanied by raspberry coulis.', price: '14.00', image: 'https://images.pexels.com/photos/4110101/pexels-photo-4110101.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: true, is_vegetarian: true, is_gluten_free: true },
  { id: '8', category_slug: 'desserts', category_name: 'Desserts', name: 'Matcha Crème Brûlée', description: 'Classic custard flavored with ceremonial grade matcha and caramelized sugar.', price: '12.00', image: 'https://images.pexels.com/photos/5946636/pexels-photo-5946636.jpeg?auto=compress&cs=tinysrgb&w=800', is_vegan: false, is_vegetarian: true, is_gluten_free: true },
];

async function fetchMenuData() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
  let categoriesData = [...MOCK_CATEGORIES];
  let itemsData = [...MOCK_ITEMS];

  try {
    // Parallel fetching mechanism leveraging next ISR
    const [catRes, itemsRes] = await Promise.all([
      fetch(`${apiUrl}/menu/categories/`, { next: { revalidate: 3600 } }),
      fetch(`${apiUrl}/menu/items/`, { next: { revalidate: 3600 } })
    ]);

    if (catRes.ok) {
      const catJson = await catRes.json();
      if (catJson.data && catJson.data.length > 0) categoriesData = catJson.data;
    }

    if (itemsRes.ok) {
      const itemsJson = await itemsRes.json();
      if (itemsJson.data && itemsJson.data.length > 0) {
        itemsData = itemsJson.data.map((item: any) => ({
          ...item,
          image: item.image || MOCK_ITEMS.find(m => m.name === item.name)?.image || null
        }));
      }
    }
  } catch (error) {
    console.error("API Fetch Error - Using fallback mock data:", error);
  }

  return { categories: categoriesData, items: itemsData };
}

export default async function MenuPage() {
  const { categories, items } = await fetchMenuData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "name": "Lumina Dinner Menu",
    "mainEntityOfPage": "https://luminarestaurant.com/menu",
    "hasMenuSection": categories.map(cat => ({
      "@type": "MenuSection",
      "name": cat.name,
      "hasMenuItem": items
        .filter(item => item.category_slug === cat.slug || item.category_name === cat.name)
        .map(item => ({
          "@type": "MenuItem",
          "name": item.name,
          "description": item.description,
          "offers": {
            "@type": "Offer",
            "price": item.price,
            "priceCurrency": "USD"
          }
        }))
    }))
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>Discover</p>
          <h1 className={styles.title}>Our Menu</h1>
        </div>
      </section>

      <section className={styles.menuSection}>
        <div className="container">
          <MenuInteract categories={categories} items={items} />
        </div>
      </section>
    </main>
  );
}
