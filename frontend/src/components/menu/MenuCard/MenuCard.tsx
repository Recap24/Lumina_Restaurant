import Image from 'next/image';
import styles from './MenuCard.module.css';

export interface MenuItemProps {
  id: string | number;
  category_name?: string;
  category_slug?: string;
  name: string;
  description: string;
  price: string;
  image: string | null;
  is_vegan: boolean;
  is_vegetarian: boolean;
  is_gluten_free: boolean;
}

export function MenuCard({ item }: { item: MenuItemProps }) {
  return (
    <div className={styles.card}>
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
          <div className={styles.fallbackImage}>
            Lumina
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
  );
}
