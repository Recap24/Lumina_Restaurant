import { Hero } from '@/components/home/Hero';
import { FeaturedMenu } from '@/components/home/FeaturedMenu';
import { Testimonials } from '@/components/home/Testimonials';
import { NewsletterForm } from '@/components/home/NewsletterForm';
import { CTASection } from '@/components/home/CTASection';
import { FadeIn } from '@/components/ui';

export default function Home() {
  return (
    <>
      <FadeIn duration={0.8} direction="none">
        <Hero />
      </FadeIn>
      <FadeIn delay={0.2}>
        <FeaturedMenu />
      </FadeIn>
      <FadeIn delay={0.2}>
        <Testimonials />
      </FadeIn>
      <FadeIn delay={0.2}>
        <section style={{ padding: 'var(--space-16) 0', backgroundColor: 'var(--color-neutral-950)' }}>
          <NewsletterForm />
        </section>
      </FadeIn>
      <FadeIn delay={0.2} direction="up" viewportMargin="-50px">
        <CTASection />
      </FadeIn>
    </>
  );
}
