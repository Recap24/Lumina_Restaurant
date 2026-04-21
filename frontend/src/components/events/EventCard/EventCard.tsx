import Image from 'next/image';
import Link from 'next/link';
import styles from './EventCard.module.css';

interface EventCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  price: string | null;
}

export function EventCard({ slug, title, description, image, date, time, price }: EventCardProps) {
  // Parsing algorithmic date bounds
  const eventDate = new Date(date);
  const month = eventDate.toLocaleString('en-US', { month: 'short' });
  const day = eventDate.getDate();

  return (
    <Link href={`/events/${slug}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <div className={styles.dateBadge}>
          <span className={styles.dateMonth}>{month}</span>
          <span className={styles.dateDay}>{day}</span>
        </div>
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
        <h3 className={styles.title}>{title}</h3>
        
        <div className={styles.metadata}>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {time}
          </span>
        </div>
        
        <p className={styles.description}>{description}</p>
        
        <div className={styles.footer}>
          <span className={styles.price}>{price ? `$${price}` : 'Free Entry'}</span>
          <span className={styles.readMore}>View Details →</span>
        </div>
      </div>
    </Link>
  );
}
