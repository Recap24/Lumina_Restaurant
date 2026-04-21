from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema, OpenApiParameter
from .models import BlogPost
from .serializers import BlogPostListSerializer, BlogPostDetailSerializer


class BlogPostListView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="List published blog posts",
        parameters=[OpenApiParameter('category', str, description='Filter by category slug')],
        responses={200: BlogPostListSerializer(many=True)},
    )
    def get(self, request):
        qs = BlogPost.objects.filter(is_active=True)
        category = request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)
        serializer = BlogPostListSerializer(qs, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})


class BlogPostDetailView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Get blog post detail by slug",
        responses={200: BlogPostDetailSerializer},
    )
    def get(self, request, slug):
        post = get_object_or_404(BlogPost, slug=slug, is_active=True)
        serializer = BlogPostDetailSerializer(post, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})
