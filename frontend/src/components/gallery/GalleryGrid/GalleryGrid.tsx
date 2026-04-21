"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import styles from './GalleryGrid.module.css';
import { Lightbox } from '../Lightbox';

interface GalleryImage {
  id: number;
  title: string;
  image: string;
  category: string;
  is_featured: boolean;
}

interface GalleryGridProps {
  initialImages: GalleryImage[];
}

export function GalleryGrid({ initialImages }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<{ url: string, title: string } | null>(null);

  // Dynamic filtering
  const filteredImages = activeCategory === 'all'
    ? initialImages
    : initialImages.filter(img => img.category === activeCategory);

  const categories = ['all', 'interior', 'food', 'events'];

  const openLightbox = (url: string, title: string) => {
    setCurrentImage({ url, title });
    setLightboxOpen(true);
  };

  return (
    <>
      {/* Filters */}
      <div className={styles.filterContainer} role="tablist" aria-label="Gallery Categories">
        {categories.map(cat => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Layout */}
      <motion.div layout className={styles.masonryGrid}>
        <AnimatePresence>
          {filteredImages.map((img) => (
            <motion.div
              layout
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className={styles.masonryItem}
              style={{
                aspectRatio: '4/5'
              }}
              onClick={() => openLightbox(img.image, img.title)}
            >
              <div className={styles.imageWrapper} style={{ height: '100%', width: '100%' }}>
                {img.image ? (
                  <Image
                    src={img.image}
                    alt={img.title}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--color-neutral-800)' }} />
                )}
                <div className={styles.overlay}>
                  <h3 className={styles.imageTitle}>{img.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Module Overlay */}
      <Lightbox
        isOpen={lightboxOpen}
        imageUrl={currentImage?.url || null}
        imageTitle={currentImage?.title || ''}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
