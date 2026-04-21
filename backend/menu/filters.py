import django_filters
from .models import MenuItem


class MenuItemFilter(django_filters.FilterSet):
    category = django_filters.CharFilter(field_name='category__slug')
    min_price = django_filters.NumberFilter(field_name='price', lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name='price', lookup_expr='lte')
    is_featured = django_filters.BooleanFilter()
    is_available = django_filters.BooleanFilter()
    is_vegetarian = django_filters.BooleanFilter()
    is_vegan = django_filters.BooleanFilter()
    is_gluten_free = django_filters.BooleanFilter()

    class Meta:
        model = MenuItem
        fields = ['category', 'is_featured', 'is_available', 'is_vegetarian', 'is_vegan', 'is_gluten_free']
