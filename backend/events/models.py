from django.db import models
from core.models import PublishableModel


class Event(PublishableModel):
    CATEGORY_CHOICES = [
        ('dining',   'Dining Experience'),
        ('wine',     'Wine Tasting'),
        ('cooking',  'Cooking Class'),
        ('music',    'Live Music'),
        ('holiday',  'Holiday Special'),
        ('private',  'Private Event'),
    ]

    title             = models.CharField(max_length=200)
    slug              = models.SlugField(unique=True)
    description       = models.TextField()
    short_description = models.CharField(max_length=300)
    image             = models.ImageField(upload_to='events/', blank=True, null=True)
    date              = models.DateField(db_index=True)
    start_time        = models.TimeField()
    end_time          = models.TimeField()
    price             = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    capacity          = models.PositiveIntegerField(default=40)
    registered_count  = models.PositiveIntegerField(default=0)
    category          = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='dining')

    class Meta:
        ordering = ['date', 'start_time']

    def __str__(self):
        return f"{self.title} ({self.date})"

    @property
    def is_sold_out(self):
        return self.registered_count >= self.capacity

    @property
    def spots_remaining(self):
        return max(0, self.capacity - self.registered_count)

    @property
    def time(self):
        """Alias used by the frontend EventCard component."""
        return self.start_time.strftime('%H:%M') if self.start_time else ''


class EventRsvp(PublishableModel):
    event      = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='rsvps')
    name       = models.CharField(max_length=200)
    email      = models.EmailField()
    guests     = models.PositiveSmallIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['event', 'email']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} → {self.event.title}"
