from django.contrib import admin
from .models import Category, MenuItem


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'sort_order', 'is_active']
    list_editable = ['sort_order', 'is_active']
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ['name']
    ordering = ['sort_order']


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'is_featured', 'is_available', 'is_active']
    list_editable = ['is_featured', 'is_available', 'is_active']
    list_filter = ['category', 'is_featured', 'is_available', 'is_vegetarian', 'is_vegan', 'is_gluten_free']
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ['name', 'description']
    ordering = ['category__sort_order', 'name']
    fieldsets = (
        ('Basic Info', {'fields': ('category', 'name', 'slug', 'description', 'price', 'image')}),
        ('Dietary & Tags', {'fields': ('tags', 'spice_level', 'calories', 'prep_time', 'is_vegetarian', 'is_vegan', 'is_gluten_free')}),
        ('Visibility', {'fields': ('is_featured', 'is_available', 'is_active', 'published_at')}),
    )
