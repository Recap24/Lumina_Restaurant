from django.db import models
from core.models import PublishableModel


class BlogPost(PublishableModel):
    CATEGORY_CHOICES = [
        ('culinary',      'Culinary'),
        ('press',         'Press'),
        ('behind_scenes', 'Behind the Scenes'),
        ('events',        'Events'),
        ('seasonal',      'Seasonal'),
    ]

    title        = models.CharField(max_length=300)
    slug         = models.SlugField(unique=True, max_length=320)
    content      = models.TextField()
    excerpt      = models.CharField(max_length=400, blank=True)
    image        = models.ImageField(upload_to='blog/', blank=True, null=True)
    author       = models.CharField(max_length=200)
    category     = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='culinary')
    tags         = models.JSONField(default=list, blank=True)
    read_time    = models.PositiveSmallIntegerField(default=5, help_text='Estimated minutes to read')

    class Meta:
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        # Auto-generate excerpt from content if not set
        if not self.excerpt and self.content:
            self.excerpt = self.content[:397] + '...' if len(self.content) > 400 else self.content
        super().save(*args, **kwargs)
