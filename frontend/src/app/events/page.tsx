import { EventCard } from '@/components/events/EventCard';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui';
import styles from './page.module.css';

export const metadata = {
  title: 'Special Events | Lumina Fine Dining',
  description: 'Discover upcoming culinary events, private parties, and exclusive wine tastings at Lumina.',
};

export const revalidate = 3600; // Native ISR Caching

export default async function EventsPage() {
  let events = [];

  const MOCK_EVENTS = [
    {
      slug: 'winter-tasting-menu',
      title: 'Winter Truffle Tasting Menu',
      description: 'An exclusive 7-course culinary journey navigating the complexities of winter black truffles sourced directly from Alba.',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2027-11-15',
      time: '19:00',
      price: '250.00'
    },
    {
      slug: 'wine-maker-dinner',
      title: 'Winemaker Dinner: Local Vineyards',
      description: 'Join us for an intimate evening featuring exclusive unreleased vintages poured directly by the lead winemaker.',
      image: 'https://images.pexels.com/photos/290316/pexels-photo-290316.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2027-11-28',
      time: '18:30',
      price: '180.00'
    },
    {
      slug: 'new-years-eve-gala',
      title: 'New Year’s Eve Platinum Gala',
      description: 'Ring in the New Year at Lumina! This exclusive ticket includes an unlimited champagne reception and a monumental 9-course service.',
      image: 'https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2027-12-31',
      time: '20:30',
      price: '350.00'
    }
  ];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/events/`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const json = await res.json();
      const fetchedEvents = json.data || json.results || (Array.isArray(json) ? json : []);
      
      if (fetchedEvents.length > 0) {
        events = fetchedEvents.map((evt: any) => ({
          ...evt,
          image: evt.image || MOCK_EVENTS.find(m => m.slug === evt.slug)?.image || MOCK_EVENTS[0].image
        }));
      }
    }
  } catch (error) {
    // Silently continue for offline mock ingestion
  }

  // Fallback Logic mapping premium Unsplash modules if the Database is unseeded / empty
  if (!events || events.length === 0) {
    events = MOCK_EVENTS;
  }

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>Discover</p>
          <h1 className={styles.title}>Upcoming Events</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className="container">
          <StaggerGroup staggerDelay={0.15} className={styles.grid}>
            {events.map((evt: any) => (
              <StaggerItem key={evt.slug}>
                <EventCard
                  slug={evt.slug}
                  title={evt.title}
                  description={evt.description}
                  image={evt.image}
                  date={evt.date}
                  time={evt.time}
                  price={evt.price}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </main>
  );
}
