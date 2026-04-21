import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://luminarestaurant.com';

  // Static routes
  const staticRoutes = [
    '',
    '/menu',
    '/about',
    '/gallery',
    '/events',
    '/blog',
    '/reservation',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic Blog posts
  let blogRoutes: any[] = [];
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/blog/posts/`);
    if (res.ok) {
      const data = await res.json();
      const posts = Array.isArray(data) ? data : (data.data || data.posts || []);
      blogRoutes = posts.map((post: any) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated_at || post.published_at),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      }));
    }
  } catch (e) {
    console.error('Sitemap: Failed to fetch blog posts');
  }

  // Dynamic Events
  let eventRoutes: any[] = [];
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
    const res = await fetch(`${apiUrl}/events/list/`);
    if (res.ok) {
      const data = await res.json();
      const events = Array.isArray(data) ? data : (data.data || []);
      eventRoutes = events.map((event: any) => ({
        url: `${baseUrl}/events/${event.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }));
    }
  } catch (e) {
    console.error('Sitemap: Failed to fetch events');
  }

  return [...staticRoutes, ...blogRoutes, ...eventRoutes];
}
