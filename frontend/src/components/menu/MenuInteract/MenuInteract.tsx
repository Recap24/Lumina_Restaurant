"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuCard, MenuItemProps } from '../MenuCard';
import styles from './MenuInteract.module.css';

interface CategoryProps {
  id: string | number;
  name: string;
  slug: string;
}

interface MenuInteractProps {
  categories: CategoryProps[];
  items: MenuItemProps[];
}

export function MenuInteract({ categories, items }: MenuInteractProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [veganOnly, setVeganOnly] = useState(false);
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);

  // Derive the filtered items dynamically
  const filteredItems = items.filter((item) => {
    // Check Category Match
    const matchesCategory = activeCategory === 'all' || item.category_slug === activeCategory;

    // Check Dietary Match
    const matchesVeg = vegetarianOnly ? item.is_vegetarian || item.is_vegan : true;
    const matchesVegan = veganOnly ? item.is_vegan : true;
    const matchesGluten = glutenFreeOnly ? item.is_gluten_free : true;

    return matchesCategory && matchesVeg && matchesVegan && matchesGluten;
  });

  return (
    <div className={styles.container}>
      {/* Interactive Controls Segment */}
      <div className={styles.controls}>
        <div className={styles.categories}>
          <button
            className={`${styles.pill} ${activeCategory === 'all' ? styles.pillActive : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Delicacies
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.pill} ${activeCategory === cat.slug ? styles.pillActive : ''}`}
              onClick={() => setActiveCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className={styles.filters}>
          <label className={styles.filterLabel}>
            <input
              type="checkbox"
              className={styles.filterCheckbox}
              checked={vegetarianOnly}
              onChange={(e) => setVegetarianOnly(e.target.checked)}
            />
            Vegetarian
          </label>
          <label className={styles.filterLabel}>
            <input
              type="checkbox"
              className={styles.filterCheckbox}
              checked={veganOnly}
              onChange={(e) => setVeganOnly(e.target.checked)}
            />
            Vegan
          </label>
          <label className={styles.filterLabel}>
            <input
              type="checkbox"
              className={styles.filterCheckbox}
              checked={glutenFreeOnly}
              onChange={(e) => setGlutenFreeOnly(e.target.checked)}
            />
            Gluten-Free
          </label>
        </div>
      </div>

      {/* Grid Rendering Segment */}
      <motion.div layout className={styles.grid}>
        <AnimatePresence>
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))
          ) : (
            <motion.div
              className={styles.emptyState}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No dishes match your selected filters. Please adjust and try again.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
