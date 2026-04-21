from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema
from .models import Album, GalleryImage
from .serializers import AlbumListSerializer, AlbumDetailSerializer, GalleryImageSerializer


class GalleryImageListView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="List all gallery images",
        responses={200: GalleryImageSerializer(many=True)},
    )
    def get(self, request):
        images = GalleryImage.objects.select_related('album').order_by('sort_order', '-created_at')
        serializer = GalleryImageSerializer(images, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})


class AlbumListView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="List all active albums",
        responses={200: AlbumListSerializer(many=True)},
    )
    def get(self, request):
        albums = Album.objects.filter(is_active=True).prefetch_related('images')
        serializer = AlbumListSerializer(albums, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})


class AlbumDetailView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Get album with all its images",
        responses={200: AlbumDetailSerializer},
    )
    def get(self, request, slug):
        album = get_object_or_404(Album, slug=slug, is_active=True)
        serializer = AlbumDetailSerializer(album, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})
