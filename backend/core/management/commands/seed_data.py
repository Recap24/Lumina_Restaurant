"""
Management command to seed the database with realistic demo data.
Run: python manage.py seed_data
"""
from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import date, time, timedelta


class Command(BaseCommand):
    help = 'Seed the database with demo data for all apps'

    def handle(self, *args, **options):
        self.stdout.write('🌱 Seeding database...')
        self._seed_menu()
        self._seed_events()
        self._seed_gallery()
        self._seed_testimonials()
        self._seed_blog()
        self.stdout.write(self.style.SUCCESS('✅ Seeding complete!'))

    # ── Menu ─────────────────────────────────────────────────────────────────
    def _seed_menu(self):
        from menu.models import Category, MenuItem
        categories = [
            {'name': 'Starters',    'slug': 'starters',    'sort_order': 1},
            {'name': 'Main Course', 'slug': 'main-course', 'sort_order': 2},
            {'name': 'Seafood',     'slug': 'seafood',     'sort_order': 3},
            {'name': 'Desserts',    'slug': 'desserts',    'sort_order': 4},
        ]
        cat_objs = {}
        for c in categories:
            obj, _ = Category.objects.get_or_create(slug=c['slug'], defaults=c)
            cat_objs[c['slug']] = obj

        items = [
            {'category': 'starters',    'name': 'Burrata Bruschetta',      'slug': 'burrata-bruschetta',      'description': 'Fresh burrata, heirloom tomatoes, basil, and balsamic reduction on sourdough.',            'price': '16.00', 'tags': ['vegetarian'],       'is_featured': False},
            {'category': 'starters',    'name': 'Wagyu Beef Tartare',       'slug': 'wagyu-beef-tartare',       'description': 'Hand-cut wagyu, cured egg yolk, capers, and toasted brioche.',                         'price': '24.00', 'tags': [],                   'is_featured': False},
            {'category': 'main-course', 'name': 'Truffle Risotto',          'slug': 'truffle-risotto',          'description': 'Creamy arborio rice with wild mushrooms, black truffle shavings, and aged parmesan.',  'price': '28.00', 'tags': ['vegetarian', 'gluten-free'], 'is_featured': True},
            {'category': 'main-course', 'name': 'Filet Mignon',             'slug': 'filet-mignon',             'description': '8oz prime filet with asparagus, roasted garlic mash, and red wine demi-glace.',         'price': '52.00', 'tags': ['gluten-free'],       'is_featured': True},
            {'category': 'seafood',     'name': 'Pan-Seared Scallops',      'slug': 'pan-seared-scallops',      'description': 'Diver scallops over cauliflower purée with brown butter caper sauce.',                  'price': '34.50', 'tags': ['gluten-free'],       'is_featured': True},
            {'category': 'seafood',     'name': 'Miso Glazed Black Cod',    'slug': 'miso-glazed-black-cod',    'description': 'Sustainably sourced black cod with bok choy and ginger-dashi broth.',                   'price': '42.00', 'tags': ['gluten-free'],       'is_featured': False},
            {'category': 'desserts',    'name': 'Dark Chocolate Ganache',   'slug': 'dark-chocolate-ganache',   'description': 'Rich dark chocolate infused with espresso, accompanied by raspberry coulis.',            'price': '14.00', 'tags': ['vegan', 'gluten-free'],  'is_featured': False},
            {'category': 'desserts',    'name': 'Matcha Crème Brûlée',      'slug': 'matcha-creme-brulee',      'description': 'Classic custard flavored with ceremonial grade matcha and caramelized sugar.',           'price': '12.00', 'tags': ['vegetarian', 'gluten-free'], 'is_featured': False},
        ]
        for item in items:
            cat = cat_objs[item.pop('category')]
            MenuItem.objects.get_or_create(
                slug=item['slug'],
                defaults={**item, 'category': cat, 'is_active': True, 'is_available': True}
            )
        self.stdout.write('  ✓ Menu seeded')

    # ── Events ────────────────────────────────────────────────────────────────
    def _seed_events(self):
        from events.models import Event
        future = timezone.localdate() + timedelta(days=30)
        events = [
            {
                'slug': 'winter-tasting-menu',
                'title': 'Winter Truffle Tasting Menu',
                'short_description': 'An exclusive 7-course journey through the complexities of winter black truffles.',
                'description': 'An exclusive 7-course culinary journey navigating the complexities of winter black truffles sourced directly from Alba. Paired expertly by our master Sommelier.',
                'date': future,
                'start_time': time(19, 0),
                'end_time': time(22, 0),
                'price': '250.00',
                'capacity': 40,
                'category': 'dining',
            },
            {
                'slug': 'wine-maker-dinner',
                'title': 'Winemaker Dinner: Local Vineyards',
                'short_description': 'Intimate evening featuring exclusive unreleased vintages.',
                'description': 'Join us for an intimate evening featuring exclusive unreleased vintages poured directly by the lead winemaker.',
                'date': future + timedelta(days=13),
                'start_time': time(18, 30),
                'end_time': time(21, 30),
                'price': '180.00',
                'capacity': 24,
                'category': 'wine',
            },
            {
                'slug': 'new-years-eve-gala',
                'title': "New Year's Eve Platinum Gala",
                'short_description': 'Ring in the New Year with a 9-course midnight service.',
                'description': "Ring in the New Year at Lumina! This exclusive ticket includes an unlimited champagne reception, live jazz quintet, and a monumental 9-course midnight service.",
                'date': future + timedelta(days=60),
                'start_time': time(20, 30),
                'end_time': time(0, 30),
                'price': '350.00',
                'capacity': 80,
                'category': 'dining',
            },
        ]
        for e in events:
            Event.objects.get_or_create(slug=e['slug'], defaults={**e, 'is_active': True})
        self.stdout.write('  ✓ Events seeded')

    # ── Gallery ───────────────────────────────────────────────────────────────
    def _seed_gallery(self):
        from gallery.models import Album, GalleryImage
        album, _ = Album.objects.get_or_create(
            slug='lumina-highlights',
            defaults={'title': 'Lumina Highlights', 'description': 'The best of Lumina.', 'sort_order': 1, 'is_active': True}
        )
        images = [
            {'alt_text': 'Main Dining Room',    'caption': 'Main Dining Room',    'category': 'interior', 'is_featured': True},
            {'alt_text': 'Wagyu Beef Tartare',  'caption': 'Wagyu Beef Tartare',  'category': 'food',     'is_featured': True},
            {'alt_text': 'Private Wine Cellar', 'caption': 'Private Wine Cellar', 'category': 'interior', 'is_featured': False},
            {'alt_text': 'Seared Scallops',     'caption': 'Seared Scallops',     'category': 'food',     'is_featured': False},
            {'alt_text': 'Corporate Retreat',   'caption': 'Corporate Retreat',   'category': 'events',   'is_featured': False},
            {'alt_text': 'Signature Cocktails', 'caption': 'Signature Cocktails', 'category': 'food',     'is_featured': True},
            {'alt_text': 'Lumina Entrance',     'caption': 'Lumina Entrance',     'category': 'interior', 'is_featured': False},
            {'alt_text': 'Wedding Reception',   'caption': 'Wedding Reception',   'category': 'events',   'is_featured': True},
        ]
        for i, img in enumerate(images):
            GalleryImage.objects.get_or_create(
                album=album,
                alt_text=img['alt_text'],
                defaults={**img, 'sort_order': i, 'image': ''}
            )
        self.stdout.write('  ✓ Gallery seeded')

    # ── Testimonials ──────────────────────────────────────────────────────────
    def _seed_testimonials(self):
        from testimonials.models import Testimonial
        testimonials = [
            {'customer_name': 'Eleanor Richards', 'rating': 5, 'text': 'An absolute masterpiece of culinary execution. Every bite was an explosion of carefully paired flavors.', 'source': 'google', 'is_featured': True},
            {'customer_name': 'Jonathan Pierce',  'rating': 5, 'text': 'The truffle risotto is life-changing. Combined with the impeccable ambiance, Lumina is heavily recommended.', 'source': 'yelp',   'is_featured': True},
            {'customer_name': 'Samantha & David', 'rating': 5, 'text': 'A flawless dining experience. The staff anticipated our every need without ever hovering.', 'source': 'website', 'is_featured': True},
        ]
        for t in testimonials:
            Testimonial.objects.get_or_create(
                customer_name=t['customer_name'],
                defaults={**t, 'is_active': True}
            )
        self.stdout.write('  ✓ Testimonials seeded')

    # ── Blog ──────────────────────────────────────────────────────────────────
    def _seed_blog(self):
        from blog.models import BlogPost
        posts = [
            {
                'slug': 'philosophy-of-sustainable-sourcing',
                'title': 'The Philosophy of Sustainable Sourcing: A Conversation with Our Head Chef',
                'content': '## The Journey of the Ingredient\n\nAt Lumina, we believe that **excellence** on the plate begins long before a knife touches a cutting board.\n\nWe spend countless hours meeting directly with local farmers and harvesters.\n\n> "To cook without respecting the origin of your ingredients is akin to painting without understanding color." — Executive Chef Julian',
                'author': 'Executive Chef Julian',
                'category': 'culinary',
                'read_time': 4,
            },
            {
                'slug': 'awarded-third-michelin-star',
                'title': 'Lumina Awarded Prestigious Third Michelin Star',
                'content': "We are humbled to announce that the Michelin Guide has officially awarded Lumina its three-star rating.\n\nThe difference between two and three stars is immense — it signifies **\"Exceptional cuisine, worth a special journey.\"**\n\nWe dedicate this to our kitchen brigade.",
                'author': 'Lumina PR Team',
                'category': 'press',
                'read_time': 3,
            },
            {
                'slug': 'behind-the-scenes-wine-cellar',
                'title': 'Curating the Cellar: How We Select Our Vintage Pours',
                'content': "Our 500-bottle cellar is the result of years of careful curation by Head Sommelier Sofia Laurent.\n\nEvery bottle tells a story — a micro-climate, a season, a winemaker's vision. We source exclusively from estates that share our commitment to sustainable viticulture.",
                'author': 'Head Sommelier Sofia',
                'category': 'behind_scenes',
                'read_time': 5,
            },
        ]
        for p in posts:
            BlogPost.objects.get_or_create(
                slug=p['slug'],
                defaults={**p, 'is_active': True, 'published_at': timezone.now()}
            )
        self.stdout.write('  ✓ Blog seeded')
