import Image from 'next/image';
import Link from 'next/link';
import styles from './BlogCard.module.css';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  category: string;
  date: string;
}

export function BlogCard({ slug, title, excerpt, image, author, category, date }: BlogCardProps) {
  // Parsing date logic safely
  const publishedDate = new Date(date);
  const formattedDate = publishedDate.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  // Clean formatting for the category Pill hook
  const cleanCategory = category.replace('_', ' ');

  return (
    <Link href={`/blog/${slug}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <span className={styles.categoryBadge}>{cleanCategory}</span>
        {image ? (
          <Image 
            src={image} 
            alt={title}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--color-neutral-800)' }} />
        )}
      </div>
      
      <div className={styles.content}>
        <span className={styles.date}>{formattedDate}</span>
        <h3 className={styles.title}>{title}</h3>
        
        <p className={styles.excerpt}>{excerpt}</p>
        
        <div className={styles.footer}>
          <span className={styles.author}>By {author}</span>
          <span className={styles.readMore}>
            Read Article
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
