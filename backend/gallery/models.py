from django.db import models
from core.models import PublishableModel, TimeStampedModel


class Album(PublishableModel):
    title       = models.CharField(max_length=200)
    slug        = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='gallery/covers/', blank=True, null=True)
    sort_order  = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', 'title']

    def __str__(self):
        return self.title


class GalleryImage(TimeStampedModel):
    album      = models.ForeignKey(Album, on_delete=models.CASCADE, related_name='images')
    image      = models.ImageField(upload_to='gallery/photos/')
    caption    = models.CharField(max_length=300, blank=True)
    alt_text   = models.CharField(max_length=300)
    category   = models.CharField(max_length=50, default='general',
                                  choices=[('interior','Interior'),('food','Food'),('events','Events'),('general','General')])
    is_featured = models.BooleanField(default=False)
    sort_order  = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', '-created_at']

    def __str__(self):
        return self.alt_text or f"Image {self.id}"

    @property
    def title(self):
        return self.caption or self.alt_text
