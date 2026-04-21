from django.contrib import admin
from .models import Event, EventRsvp


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display  = ['title', 'date', 'start_time', 'category', 'capacity', 'registered_count', 'is_active']
    list_filter   = ['category', 'is_active', 'date']
    prepopulated_fields = {'slug': ('title',)}
    search_fields = ['title', 'description']
    ordering = ['date']


@admin.register(EventRsvp)
class EventRsvpAdmin(admin.ModelAdmin):
    list_display  = ['name', 'email', 'event', 'guests', 'created_at']
    list_filter   = ['event']
    search_fields = ['name', 'email']
    readonly_fields = ['created_at']
