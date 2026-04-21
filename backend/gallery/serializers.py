from rest_framework import serializers
from .models import Album, GalleryImage


class GalleryImageSerializer(serializers.ModelSerializer):
    title = serializers.SerializerMethodField()

    class Meta:
        model = GalleryImage
        fields = ['id', 'image', 'caption', 'alt_text', 'title', 'category', 'is_featured', 'sort_order']

    def get_title(self, obj):
        return obj.title


class AlbumListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Album
        fields = ['id', 'slug', 'title', 'description', 'cover_image', 'sort_order']


class AlbumDetailSerializer(serializers.ModelSerializer):
    images = GalleryImageSerializer(many=True, read_only=True)

    class Meta:
        model = Album
        fields = ['id', 'slug', 'title', 'description', 'cover_image', 'sort_order', 'images']
