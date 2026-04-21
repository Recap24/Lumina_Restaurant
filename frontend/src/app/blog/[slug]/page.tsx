import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import styles from './page.module.css';

export async function generateStaticParams() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/blog/posts/`);
    if (!res.ok) return [];
    const data = await res.json();
    const posts = Array.isArray(data) ? data : (data.data || data.posts || []);
    return posts.map((post: any) => ({
      slug: post.slug,
    }));
  } catch (err) {
    // Return mock slugs for build stability if API is unreachable
    return [
      { slug: 'philosophy-of-sustainable-sourcing' },
      { slug: 'awarded-third-michelin-star' }
    ];
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  let postData: any = null;

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/blog/posts/${params.slug}/`, { next: { revalidate: 3600 } });
    
    if (res.ok) {
      postData = await res.json();
    } else {
      throw new Error("Target offline");
    }
  } catch (err) {
    // Dynamic Fallback Matrix triggering gorgeous offline mock datasets
    const slugMap: Record<string, any> = {
      'philosophy-of-sustainable-sourcing': {
        title: 'The Philosophy of Sustainable Sourcing: A Conversation with Our Head Chef',
        content: `
At Lumina, we believe that **excellence** on the plate begins long before a knife touches a cutting board. It starts in the soil. It begins with the micro-climates of the farms we partner with.

## The Journey of the Ingredient
We spend countless hours traversing the local agricultural valleys meeting directly with the harvesters. 
- *Local Foraging:* We mandate that 80% of our seasonal herbaceous profiles are sourced within a 40-mile radius.
- *Ethical Fishing:* The oceanic proteins we serve are exclusively line-caught by vessels committed to sustainable ecosystem preservation.

> "To cook without respecting the origin of your ingredients is akin to painting without understanding color." — Executive Chef Julian

### Looking Forward
Our latest Winter Tasting array is the absolute culmination of these policies. We invite you to experience the crisp, unadulterated freshness that only ethical, deeply cared for harvesting can produce.
        `,
        image: 'https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&q=80&w=1200',
        author: 'Executive Chef Julian',
        category: 'culinary',
        published_at: '2027-10-12T00:00:00Z',
      },
      'awarded-third-michelin-star': {
        title: 'Lumina Awarded Prestigious Third Michelin Star',
        content: `
We are indescribably humbled to announce that the Michelin Guide has officially awarded Lumina its ultimate, three-star rating.

## What This Means
The difference between two and three stars in the culinary world is an immense, incredibly taxing chasm. It dictates an expansion from "excellent cooking" into what the Guide considers: **"Exceptional cuisine, worth a special journey."**

We want to dedicate this paramount achievement to our kitchen brigade. They endure grueling hours pushing the absolute physical boundaries of flavor chemistry.

We look forward to pouring a glass of champagne with you.
        `,
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200',
        author: 'Lumina PR Team',
        category: 'press',
        published_at: '2027-11-05T00:00:00Z',
      }
    };

    postData = slugMap[params.slug] || null;
  }

  if (!postData) return notFound();

  // Formatting configurations natively
  const pubDate = new Date(postData.published_at);
  const formattedDate = pubDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const cleanCategory = postData.category.replace('_', ' ');

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": postData.title,
    "image": [postData.image],
    "datePublished": postData.published_at,
    "author": [{
      "@type": "Person",
      "name": postData.author,
    }],
    "publisher": {
      "@type": "Organization",
      "name": "Lumina Restaurant",
      "logo": {
        "@type": "ImageObject",
        "url": "https://luminarestaurant.com/images/logo.png"
      }
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className={styles.articleContainer}>
        <div className="container">
          <div className={styles.articleWrapper}>
            
            {/* Masthead Visual */}
            <div className={styles.heroImageWrapper}>
              <Image 
                src={postData.image} 
                alt={postData.title}
                fill
                className={styles.heroImage}
                priority
              />
            </div>

            {/* Metadata Header */}
            <header className={styles.header}>
              <div className={styles.metadata}>
                <span className={styles.category}>{cleanCategory}</span>
                <span>•</span>
                <span>{formattedDate}</span>
                <span>•</span>
                <span>By {postData.author}</span>
              </div>
              <h1 className={styles.title}>{postData.title}</h1>
            </header>

            {/* MAGIC MARKDOWN PARSING ENGINE */}
            <div className={styles.content}>
              <ReactMarkdown>{postData.content}</ReactMarkdown>
            </div>

            <Link href="/blog" className={styles.backLink}>
              ← Return to Culinary Journal
            </Link>
            
          </div>
        </div>
      </article>
    </main>
  );
}
