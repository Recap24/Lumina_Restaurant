"""
Menu app models — Category and MenuItem.
Architecture spec §11.
"""
from django.db import models
from core.models import TimeStampedModel, PublishableModel


class Category(TimeStampedModel):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='menu/categories/', blank=True, null=True)
    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['sort_order', 'name']

    def __str__(self):
        return self.name


class MenuItem(PublishableModel):
    SPICE_CHOICES = [(i, str(i)) for i in range(6)]  # 0-5

    category = models.ForeignKey(
        Category, on_delete=models.CASCADE, related_name='items'
    )
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    price = models.DecimalField(max_digits=8, decimal_places=2)
    image = models.ImageField(upload_to='menu/items/', blank=True, null=True)
    tags = models.JSONField(default=list, blank=True)  # ["vegetarian", "gluten-free"]
    spice_level = models.PositiveSmallIntegerField(choices=SPICE_CHOICES, default=0)
    calories = models.PositiveIntegerField(null=True, blank=True)
    prep_time = models.CharField(max_length=50, blank=True)
    is_featured = models.BooleanField(default=False, db_index=True)
    is_available = models.BooleanField(default=True, db_index=True)

    # Dietary flags (derived from tags but also stored for fast filtering)
    is_vegetarian = models.BooleanField(default=False, db_index=True)
    is_vegan = models.BooleanField(default=False, db_index=True)
    is_gluten_free = models.BooleanField(default=False, db_index=True)

    class Meta:
        ordering = ['category__sort_order', 'name']

    def __str__(self):
        return f"{self.name} (${self.price})"

    def save(self, *args, **kwargs):
        # Sync dietary flags from tags list
        tags_lower = [t.lower() for t in self.tags]
        self.is_vegetarian = 'vegetarian' in tags_lower or 'vegan' in tags_lower
        self.is_vegan = 'vegan' in tags_lower
        self.is_gluten_free = 'gluten-free' in tags_lower or 'gluten free' in tags_lower
        super().save(*args, **kwargs)
