from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from drf_spectacular.utils import extend_schema
from .models import Testimonial
from .serializers import TestimonialSerializer


class TestimonialListView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="List all active testimonials",
        responses={200: TestimonialSerializer(many=True)},
    )
    def get(self, request):
        qs = Testimonial.objects.filter(is_active=True)
        serializer = TestimonialSerializer(qs, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})


class FeaturedTestimonialListView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="List featured testimonials (max 6)",
        responses={200: TestimonialSerializer(many=True)},
    )
    def get(self, request):
        qs = Testimonial.objects.filter(is_active=True, is_featured=True)[:6]
        serializer = TestimonialSerializer(qs, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})
