from django.contrib import admin
from .models import Album, GalleryImage


class GalleryImageInline(admin.TabularInline):
    model = GalleryImage
    extra = 1
    fields = ['image', 'alt_text', 'caption', 'category', 'is_featured', 'sort_order']


@admin.register(Album)
class AlbumAdmin(admin.ModelAdmin):
    list_display  = ['title', 'slug', 'sort_order', 'is_active']
    prepopulated_fields = {'slug': ('title',)}
    inlines = [GalleryImageInline]


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display  = ['alt_text', 'album', 'category', 'is_featured', 'sort_order']
    list_filter   = ['album', 'category', 'is_featured']
    list_editable = ['sort_order', 'is_featured']
