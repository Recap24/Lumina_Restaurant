import styles from './Testimonials.module.css';

// Using mock data as per the architecture plan since the Testimonial backend API is scheduled for Phase 3/4.
const testimonials = [
  {
    id: 1,
    quote: "An absolute masterpiece of culinary execution. Every bite was an explosion of carefully paired flavors.",
    author: "Eleanor Richards",
    role: "Food Critic, The Daily Times",
    rating: 5
  },
  {
    id: 2,
    quote: "The truffle risotto is life-changing. Combined with the impeccable ambiance, Lumina is heavily recommended.",
    author: "Jonathan Pierce",
    role: "Local Guide",
    rating: 5
  },
  {
    id: 3,
    quote: "A flawless dining experience. The staff anticipated our every need without ever hovering.",
    author: "Samantha & David",
    role: "Anniversary Guests",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.subtitle}>Voices of Our Guests</p>
          <h2 style={{ color: 'var(--color-neutral-900)' }}>Unforgettable Experiences</h2>
        </div>
        
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <div className={styles.stars}>
                {'★'.repeat(testimonial.rating)}
              </div>
              <blockquote className={styles.quote}>
                "{testimonial.quote}"
              </blockquote>
              <div>
                <p className={styles.author}>{testimonial.author}</p>
                <p className={styles.role}>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
