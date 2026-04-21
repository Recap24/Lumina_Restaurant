import { BlogCard } from '@/components/blog/BlogCard';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui';
import styles from './page.module.css';

export const metadata = {
  title: 'Culinary Journal | Lumina Fine Dining',
  description: 'Read the latest news, culinary philosophy, and behind-the-scenes stories from the team at Lumina.',
};

export const revalidate = 3600; // Native ISR Caching

export default async function BlogPage() {
  let posts = [];

  const MOCK_POSTS = [
    {
      slug: 'philosophy-of-sustainable-sourcing',
      title: 'The Philosophy of Sustainable Sourcing: A Conversation with Our Head Chef',
      content: 'Excerpt mocked out',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      author: 'Executive Chef Julian',
      category: 'culinary',
      published_at: '2027-10-12T00:00:00Z',
    },
    {
      slug: 'awarded-third-michelin-star',
      title: 'Lumina Awarded Prestigious Third Michelin Star',
      content: 'Excerpt mocked out',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      author: 'Lumina PR Team',
      category: 'press',
      published_at: '2027-11-05T00:00:00Z',
    },
    {
      slug: 'behind-the-scenes-wine-cellar',
      title: 'Curating the Cellar: How We Select Our Vintage Pours',
      content: 'Excerpt mocked out',
      image: 'https://images.pexels.com/photos/290316/pexels-photo-290316.jpeg?auto=compress&cs=tinysrgb&w=800',
      author: 'Head Sommelier Marcus',
      category: 'behind_scenes',
      published_at: '2027-11-18T00:00:00Z',
    }
  ];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/blog/posts/`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const json = await res.json();
      const fetchedPosts = json.data || json.results || (Array.isArray(json) ? json : []);
      
      if (fetchedPosts.length > 0) {
        posts = fetchedPosts.map((post: any) => ({
          ...post,
          image: post.image || MOCK_POSTS.find(m => m.slug === post.slug)?.image || MOCK_POSTS[0].image
        }));
      }
    }
  } catch (error) {
    // Silently continue for offline mock ingestion
  }

  // Fallback Logic targeting Unsplash datasets directly mirroring standard REST responses
  if (!posts || posts.length === 0) {
    posts = MOCK_POSTS;
  }

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>Discover</p>
          <h1 className={styles.title}>Culinary Journal</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className="container">
          <StaggerGroup staggerDelay={0.15} className={styles.grid}>
            {posts.map((post: any) => {
              // Creating a clean excerpt loop for UI card ingestion
              const excerptStr = post.content.length > 120
                ? post.content.substring(0, 120) + '...'
                : post.content === 'Excerpt mocked out' // Fallback formatting hook
                  ? 'Discover the relentless dedication to culinary excellence that drives the kitchen at Lumina every single night.'
                  : post.content;
              return (
                <StaggerItem key={post.slug}>
                  <BlogCard
                    slug={post.slug}
                    title={post.title}
                    excerpt={excerptStr}
                    image={post.image}
                    author={post.author}
                    category={post.category}
                    date={post.published_at}
                  />
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </main>
  );
}
