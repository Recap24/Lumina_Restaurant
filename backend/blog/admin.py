from django.contrib import admin
from .models import BlogPost


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display  = ['title', 'author', 'category', 'is_active', 'published_at']
    list_filter   = ['category', 'is_active']
    prepopulated_fields = {'slug': ('title',)}
    search_fields = ['title', 'author', 'content']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Content',    {'fields': ('title', 'slug', 'content', 'excerpt', 'image')}),
        ('Meta',       {'fields': ('author', 'category', 'tags', 'read_time')}),
        ('Publishing', {'fields': ('is_active', 'published_at', 'created_at', 'updated_at')}),
    )
