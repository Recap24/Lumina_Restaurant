from django.contrib import admin
from .models import Reservation


@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display  = ['confirmation_code', 'customer_name', 'date', 'time', 'party_size', 'status']
    list_filter   = ['status', 'date', 'seating_preference']
    search_fields = ['confirmation_code', 'customer_name', 'email', 'phone']
    readonly_fields = ['confirmation_code', 'created_at', 'updated_at']
    ordering = ['-date', '-time']
    fieldsets = (
        ('Booking', {'fields': ('confirmation_code', 'status', 'date', 'time', 'party_size', 'seating_preference')}),
        ('Guest',   {'fields': ('customer_name', 'email', 'phone', 'special_requests')}),
        ('Meta',    {'fields': ('reminder_sent', 'created_at', 'updated_at')}),
    )
