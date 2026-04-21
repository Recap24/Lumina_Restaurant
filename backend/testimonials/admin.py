from django.contrib import admin
from .models import Testimonial


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display  = ['customer_name', 'rating', 'source', 'is_featured', 'is_active']
    list_editable = ['is_featured', 'is_active']
    list_filter   = ['source', 'rating', 'is_featured']
    search_fields = ['customer_name', 'text']
