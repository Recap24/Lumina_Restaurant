from rest_framework import serializers
from .models import Category, MenuItem


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image', 'sort_order']


class MenuItemListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list/grid views."""
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)

    class Meta:
        model = MenuItem
        fields = [
            'id', 'name', 'slug', 'description', 'price', 'image',
            'category_name', 'category_slug', 'tags', 'spice_level',
            'is_featured', 'is_available', 'is_vegetarian', 'is_vegan', 'is_gluten_free',
        ]


class MenuItemDetailSerializer(serializers.ModelSerializer):
    """Full detail serializer."""
    category = CategorySerializer(read_only=True)

    class Meta:
        model = MenuItem
        fields = [
            'id', 'name', 'slug', 'description', 'price', 'image',
            'category', 'tags', 'spice_level', 'calories', 'prep_time',
            'is_featured', 'is_available', 'is_vegetarian', 'is_vegan', 'is_gluten_free',
            'created_at', 'updated_at',
        ]
