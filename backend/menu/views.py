from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Category, MenuItem
from .serializers import CategorySerializer, MenuItemListSerializer, MenuItemDetailSerializer
from .filters import MenuItemFilter


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """List and retrieve active menu categories."""
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer
    lookup_field = 'slug'

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({'status': 'success', 'data': serializer.data})


class MenuItemViewSet(viewsets.ReadOnlyModelViewSet):
    """Browse, filter, and search menu items."""
    queryset = MenuItem.objects.filter(is_active=True).select_related('category')
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = MenuItemFilter
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'name', 'created_at']
    ordering = ['category__sort_order', 'name']
    lookup_field = 'slug'

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return MenuItemDetailSerializer
        return MenuItemListSerializer

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(queryset, many=True)
        return Response({'status': 'success', 'data': serializer.data})

    @action(detail=False, methods=['get'])
    def featured(self, request):
        items = self.get_queryset().filter(is_featured=True, is_available=True)[:6]
        serializer = MenuItemListSerializer(items, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})
