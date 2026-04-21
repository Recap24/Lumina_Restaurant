"use client";

import { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import styles from './Lightbox.module.css';

interface LightboxProps {
  isOpen: boolean;
  imageUrl: string | null;
  imageTitle: string;
  onClose: () => void;
}

export function Lightbox({ isOpen, imageUrl, imageTitle, onClose }: LightboxProps) {
  // Prevent background scrolling when lightbox is active
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';

    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Handle escape key closure independently
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && imageUrl && (
        <motion.div 
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={`View ${imageTitle}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div 
            className={styles.content}
            onClick={(e) => e.stopPropagation()} // Prevent bubbling from closing modal on image click
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className={styles.controls}>
              <button className={styles.closeButton} onClick={onClose} aria-label="Close Lightbox">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            <div className={styles.imageWrapper}>
              <Image 
                src={imageUrl} 
                alt={imageTitle} 
                fill 
                className={styles.image}
                sizes="100vw"
                quality={100}
              />
            </div>
            
            <p className={styles.caption}>{imageTitle}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
