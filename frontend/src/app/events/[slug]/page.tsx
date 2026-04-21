import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RsvpForm } from '@/components/events/RsvpForm/RsvpForm';
import styles from './page.module.css';

export async function generateStaticParams() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/events/`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.map((event: any) => ({
      slug: event.slug,
    }));
  } catch (err) {
    // Return mock slugs for build stability if API is unreachable
    return [
      { slug: 'winter-tasting-menu' },
      { slug: 'wine-maker-dinner' },
      { slug: 'new-years-eve-gala' }
    ];
  }
}

export default async function EventDetailPage({ params }: { params: { slug: string } }) {
  let eventData: any = null;

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/events/${params.slug}/`, { next: { revalidate: 3600 } });
    
    if (res.ok) {
      eventData = await res.json();
    } else {
      throw new Error("Target offline");
    }
  } catch (err) {
    // Fallback Logic targeting identical data as the parent index
    const fallbackId = params.slug === 'winter-tasting-menu' ? 1 
                    : params.slug === 'wine-maker-dinner' ? 2 
                    : params.slug === 'new-years-eve-gala' ? 3 : null;
    
    if (fallbackId) {
      eventData = {
        title: fallbackId === 1 ? 'Winter Truffle Tasting Menu' : fallbackId === 2 ? 'Winemaker Dinner: Local Vineyards' : 'New Year’s Eve Platinum Gala',
        description: fallbackId === 1 ? 'An exclusive 7-course culinary journey navigating the complexities of winter black truffles sourced directly from Alba. Paired expertly by our master Sommelier.\n\nOur Chef has worked tirelessly alongside local gatherers to secure the earliest and most fragrant truffles of the season.' 
                   : fallbackId === 2 ? 'Join us for an intimate evening featuring exclusive unreleased vintages poured directly by the lead winemaker of Whispering Pines Vineyard, spanning an interactive 4-course presentation.'
                   : 'Ring in the New Year at Lumina! This exclusive ticket includes an unlimited champagne reception, live jazz quintet, and a monumental 9-course midnight service.',
        image: fallbackId === 1 ? 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200'
             : fallbackId === 2 ? 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200'
             : 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
        date: fallbackId === 1 ? '2027-11-15' : fallbackId === 2 ? '2027-11-28' : '2027-12-31',
        time: fallbackId === 1 ? '19:00' : fallbackId === 2 ? '18:30' : '20:30',
        price: fallbackId === 1 ? '250.00' : fallbackId === 2 ? '180.00' : '350.00',
        max_capacity: 40
      };
    }
  }

  if (!eventData) return notFound();

  const eventDate = new Date(eventData.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": eventData.title,
    "startDate": `${eventData.date}T${eventData.time}`,
    "location": {
      "@type": "Place",
      "name": "Lumina Restaurant",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Culinary Avenue",
        "addressLocality": "New York",
        "addressRegion": "NY",
        "postalCode": "10001",
        "addressCountry": "US"
      }
    },
    "image": [eventData.image],
    "description": eventData.description,
    "offers": {
      "@type": "Offer",
      "url": `https://luminarestaurant.com/events/${params.slug}`,
      "price": eventData.price,
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "validFrom": new Date().toISOString()
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className={styles.hero}>
        <Image 
          src={eventData.image} 
          alt={eventData.title}
          fill
          className={styles.heroImage}
          priority
        />
        <div className={styles.heroTitleBlock}>
          <div className="container">
            <h1 className={styles.title}>{eventData.title}</h1>
          </div>
        </div>
      </section>

      <section>
        <div className={`container ${styles.contentWrapper}`}>
          
          <div className={styles.mainContent}>
            <Link href="/events" style={{ display: 'inline-block', marginBottom: 'var(--space-6)', color: 'var(--color-primary-600)', fontWeight: 'bold' }}>
              ← Back to All Events
            </Link>
            <p className={styles.description}>{eventData.description}</p>
          </div>

          <aside className={styles.sidebar}>
            <h3 className={styles.sidebarTitle}>Event Details</h3>
            
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Date</span>
              <span className={styles.detailValue}>{formattedDate}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Time</span>
              <span className={styles.detailValue}>{eventData.time}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Price</span>
              <span className={styles.detailValue}>{eventData.price ? `$${eventData.price}` : 'Free'}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Availability</span>
              <span className={styles.detailValue}>Limited to {eventData.max_capacity} Guests</span>
            </div>

            <RsvpForm />

          </aside>
          
        </div>
      </section>
    </main>
  );
}
