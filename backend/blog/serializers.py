from rest_framework import serializers
from .models import BlogPost


class BlogPostListSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = [
            'id', 'slug', 'title', 'excerpt', 'image',
            'author', 'category', 'read_time', 'published_at',
        ]


class BlogPostDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = [
            'id', 'slug', 'title', 'content', 'excerpt', 'image',
            'author', 'category', 'tags', 'read_time',
            'published_at', 'updated_at',
        ]
