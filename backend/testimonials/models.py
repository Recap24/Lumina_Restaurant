from django.db import models
from core.models import PublishableModel


class Testimonial(PublishableModel):
    SOURCE_CHOICES = [
        ('google',      'Google'),
        ('yelp',        'Yelp'),
        ('tripadvisor', 'TripAdvisor'),
        ('website',     'Website'),
        ('other',       'Other'),
    ]

    customer_name = models.CharField(max_length=100)
    avatar        = models.ImageField(upload_to='testimonials/', null=True, blank=True)
    rating        = models.PositiveSmallIntegerField(default=5)  # 1-5
    text          = models.TextField()
    source        = models.CharField(max_length=20, choices=SOURCE_CHOICES, default='website')
    is_featured   = models.BooleanField(default=False, db_index=True)

    class Meta:
        ordering = ['-is_featured', '-created_at']

    def __str__(self):
        return f"{self.customer_name} ({self.rating}★)"
