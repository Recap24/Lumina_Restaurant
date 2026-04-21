"""
Reservation model — Architecture spec §11.
"""
import random, string
from django.db import models
from django.utils import timezone
from core.models import TimeStampedModel


def generate_code():
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=4))
    return f"RES-{timezone.now().strftime('%Y-%m%d')}-{suffix}"


class Reservation(TimeStampedModel):
    STATUS_CHOICES = [
        ('pending',    'Pending'),
        ('confirmed',  'Confirmed'),
        ('cancelled',  'Cancelled'),
        ('completed',  'Completed'),
        ('no_show',    'No Show'),
    ]
    SEATING_CHOICES = [
        ('indoor',        'Indoor'),
        ('outdoor',       'Outdoor'),
        ('bar',           'Bar'),
        ('private',       'Private Room'),
        ('no_preference', 'No Preference'),
    ]

    confirmation_code   = models.CharField(max_length=30, unique=True, db_index=True, default=generate_code)
    customer_name       = models.CharField(max_length=200)
    email               = models.EmailField()
    phone               = models.CharField(max_length=30)
    date                = models.DateField(db_index=True)
    time                = models.TimeField()
    party_size          = models.PositiveSmallIntegerField()
    seating_preference  = models.CharField(max_length=20, choices=SEATING_CHOICES, default='no_preference')
    special_requests    = models.TextField(blank=True)
    status              = models.CharField(max_length=20, choices=STATUS_CHOICES, default='confirmed')
    reminder_sent       = models.BooleanField(default=False)

    class Meta:
        ordering = ['-date', '-time']
        indexes = [
            models.Index(fields=['date', 'time']),
            models.Index(fields=['status', 'date']),
            models.Index(fields=['email']),
        ]

    def __str__(self):
        return f"{self.confirmation_code} — {self.customer_name} ({self.date} {self.time})"
